const pesananAktif = JSON.parse(
    localStorage.getItem("detailPesananAktif") || "null"
);

let ratingTerpilih = 0;
let fileUlasan = [];

const detailContent = document.getElementById("detailContent");

function rupiah(angka) {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0
    }).format(Number(angka) || 0);
}

// Cegah teks input pengguna dibaca sebagai HTML
function esc(teks) {
    return String(teks ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
}

function formatTanggal(tanggal) {
    if (!tanggal) return "-";
    if (!/^\d{4}-\d{2}-\d{2}$/.test(tanggal)) return tanggal;

    return new Date(tanggal + "T00:00:00").toLocaleDateString("id-ID", {
        day: "numeric",
        month: "long",
        year: "numeric"
    });
}

function info(label, value, full = false) {
    return `
        <div class="info-item ${full ? "full" : ""}">
            <span>${label}</span>
            <strong>${value || "-"}</strong>
        </div>
    `;
}

function kelasStatus(status) {
    if (status === "Diproses") return "diproses";
    if (status === "Selesai") return "selesai";
    if (status === "Dibatalkan") return "dibatalkan";
    return "";
}

function renderDetail() {
    if (!pesananAktif) {
        detailContent.innerHTML = `
            <div class="card">
                <p>Data pesanan tidak ditemukan.</p>
                <a href="pesanan.html">Kembali ke Pesanan Saya</a>
            </div>
        `;
        return;
    }

    const p = pesananAktif;
    const status = p.status || "Menunggu Pembayaran";
    const tambahan = p.tambahan || [];
    const lokasiSingkat = [p.kecamatan, p.kota].filter(Boolean).join(", ");

    const sudahDiajukan =
        status === "Menunggu Persetujuan Pembatalan" ||
        status === "Dibatalkan";

    const mapsLink = p.maps
        ? `<a href="${esc(p.maps)}" target="_blank" rel="noopener">Lihat Lokasi</a>`
        : "-";

    detailContent.innerHTML = `
        <div class="detail-layout">

            <div class="main-column">

                <section class="card hero-card">
                    <img src="${esc(p.foto)}" alt="Foto Pelaminan"
                         onerror="this.style.visibility='hidden'">
                    <div>
                        <p class="hero-eyebrow">${esc(p.vendor) || "-"}</p>
                        <h3>${esc(p.namaPelaminan) || "-"}</h3>
                        <p>${esc(lokasiSingkat) || "-"}</p>
                        <span class="status ${kelasStatus(status)}">${esc(status)}</span>
                    </div>
                </section>

                <section class="card">
                    <h2>Data Pemesan</h2>
                    <div class="info-grid">
                        ${info("Nama Pemesan", esc(p.namaPembeli), true)}
                        ${info("Pengantin Pria", esc(p.namaPria))}
                        ${info("Pengantin Wanita", esc(p.namaWanita))}
                    </div>
                </section>

                <section class="card">
                    <h2>Lokasi Acara</h2>
                    <div class="info-grid">
                        ${info("Kota / Kabupaten", esc(p.kota))}
                        ${info("Kecamatan", esc(p.kecamatan))}
                        ${info("Nama Tempat", esc(p.namaTempat), true)}
                        ${info("Alamat Lengkap", esc(p.alamat), true)}
                        ${info("Google Maps", mapsLink, true)}
                    </div>
                </section>

            </div>

            <aside class="card payment-card">
                <h2>Rincian Pembayaran</h2>

                <div class="price-row">
                    <span>Paket</span>
                    <strong>${esc(p.paket) || "-"}</strong>
                </div>
                <div class="price-row">
                    <span>Tanggal Acara</span>
                    <strong>${formatTanggal(p.tanggal)}</strong>
                </div>
                <div class="price-row">
                    <span>Metode Bayar</span>
                    <strong>${esc(p.metodePembayaran) || "-"}</strong>
                </div>

                <hr class="price-divider">

                <div class="price-row">
                    <span>Harga Paket</span>
                    <strong>${rupiah(p.hargaPaket)}</strong>
                </div>

                ${tambahan.map(item => `
                    <div class="price-row">
                        <span>${esc(item.nama || item.name || "Tambahan")}</span>
                        <strong>${rupiah(item.subtotal || item.price || 0)}</strong>
                    </div>
                `).join("")}

                <div class="total-box">
                    <span>Total Pembayaran</span>
                    <strong>${rupiah(p.total)}</strong>
                </div>

                <div class="action-buttons">
                    ${p.ulasan
                        ? `<button type="button" class="btn-outline btn-primary-outline btn-secondary"
                                   id="viewReviewButton">Lihat Rating dan Ulasan</button>`
                        : `<button type="button" class="btn-primary"
                                   id="reviewButton">Rating dan Ulasan</button>`}

                    <button type="button" class="btn-danger" id="cancelButton"
                            ${sudahDiajukan ? "disabled" : ""}>
                        ${status === "Dibatalkan"
                            ? "Pesanan Dibatalkan"
                            : sudahDiajukan
                                ? "Pembatalan Diajukan"
                                : "Ajukan Pembatalan"}
                    </button>

                    ${status === "Menunggu Persetujuan Pembatalan"
                        ? `<p class="action-note">Menunggu persetujuan vendor.</p>`
                        : ""}
                </div>
            </aside>

        </div>
    `;

    document.getElementById("cancelButton")?.addEventListener("click", () => {
        document.getElementById("cancelReason").value = "";
        document.getElementById("cancelModal").classList.add("show");
    });

    document.getElementById("reviewButton")?.addEventListener("click", bukaFormUlasan);
    document.getElementById("viewReviewButton")?.addEventListener("click", bukaLihatUlasan);
}

function simpanPerubahan(pesanan) {
    try {
        const daftar = JSON.parse(
            localStorage.getItem("daftarPesananBrideLink") || "[]"
        );

        const index = daftar.findIndex(item =>
            String(item.id) === String(pesanan.id)
        );

        if (index !== -1) {
            daftar[index] = pesanan;
            localStorage.setItem("daftarPesananBrideLink", JSON.stringify(daftar));
        }

        localStorage.setItem("detailPesananAktif", JSON.stringify(pesanan));
        return true;
    } catch (error) {
        alert("Gagal menyimpan. Ukuran foto/video mungkin terlalu besar.");
        return false;
    }
}

/* ========== PEMBATALAN ========== */
document.getElementById("closeCancel").addEventListener("click", () => {
    document.getElementById("cancelModal").classList.remove("show");
});

document.getElementById("submitCancel").addEventListener("click", () => {
    const alasan = document.getElementById("cancelReason").value.trim();

    if (!alasan) {
        alert("Silakan tuliskan alasan pembatalan.");
        return;
    }

    pesananAktif.status = "Menunggu Persetujuan Pembatalan";
    pesananAktif.alasanPembatalan = alasan;

    if (!simpanPerubahan(pesananAktif)) return;

    document.getElementById("cancelModal").classList.remove("show");
    alert("Pengajuan pembatalan berhasil dikirim. Menunggu persetujuan vendor.");
    renderDetail();
});

/* ========== RATING DAN ULASAN ========== */
function setBintang(nilai) {
    ratingTerpilih = nilai;

    document.querySelectorAll("#ratingStars button").forEach(star => {
        star.classList.toggle("selected", Number(star.dataset.rating) <= nilai);
    });
}

function bukaFormUlasan() {
    setBintang(0);
    fileUlasan = [];
    document.getElementById("reviewText").value = "";
    document.getElementById("reviewMedia").value = "";
    document.getElementById("mediaPreview").innerHTML = "";
    document.getElementById("reviewModal").classList.add("show");
}

document.querySelectorAll("#ratingStars button").forEach(button => {
    button.addEventListener("click", () => {
        setBintang(Number(button.dataset.rating));
    });
});

document.getElementById("reviewMedia").addEventListener("change", event => {
    const files = Array.from(event.target.files);
    const preview = document.getElementById("mediaPreview");

    if (files.length > 5) {
        alert("Maksimal 5 foto atau video.");
        event.target.value = "";
        fileUlasan = [];
        preview.innerHTML = "";
        return;
    }

    fileUlasan = files;
    preview.innerHTML = "";

    files.forEach(file => {
        const url = URL.createObjectURL(file);
        const element = file.type.startsWith("video/")
            ? document.createElement("video")
            : document.createElement("img");

        element.src = url;
        if (element.tagName === "VIDEO") element.controls = true;

        preview.appendChild(element);
    });
});

document.getElementById("closeReview").addEventListener("click", () => {
    document.getElementById("reviewModal").classList.remove("show");
});

document.getElementById("submitReview").addEventListener("click", async () => {
    const ulasan = document.getElementById("reviewText").value.trim();

    if (!ratingTerpilih) {
        alert("Silakan pilih rating bintang terlebih dahulu.");
        return;
    }

    if (!ulasan) {
        alert("Silakan tuliskan ulasan kamu.");
        return;
    }

    const media = [];

    for (const file of fileUlasan) {
        const dataUrl = await new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => resolve(reader.result);
            reader.onerror = reject;
            reader.readAsDataURL(file);
        });

        media.push({
            nama: file.name,
            tipe: file.type,
            data: dataUrl
        });
    }

    pesananAktif.ulasan = {
        rating: ratingTerpilih,
        deskripsi: ulasan,
        media: media,
        tanggalKirim: new Date().toISOString()
    };

    if (!simpanPerubahan(pesananAktif)) {
        delete pesananAktif.ulasan;
        return;
    }

    document.getElementById("reviewModal").classList.remove("show");
    alert("Terima kasih! Rating dan ulasan berhasil dikirim.");
    renderDetail();
});

/* ========== LIHAT RATING DAN ULASAN ========== */
function bukaLihatUlasan() {
    const u = pesananAktif.ulasan;
    if (!u) return;

    let bintang = "";
    for (let i = 1; i <= 5; i++) {
        bintang += `<span class="${i <= u.rating ? "on" : ""}">★</span>`;
    }

    const media = (u.media || []).map(m =>
        m.tipe.startsWith("video/")
            ? `<video src="${m.data}" controls></video>`
            : `<img src="${m.data}" alt="${esc(m.nama)}">`
    ).join("");

    document.getElementById("viewReviewContent").innerHTML = `
        <div class="stars-static">${bintang}</div>
        <p class="view-review-text">${esc(u.deskripsi)}</p>
        ${media ? `<div class="media-preview">${media}</div>` : ""}
        <p class="view-review-date">
            Dikirim pada ${new Date(u.tanggalKirim).toLocaleDateString("id-ID", {
                day: "numeric", month: "long", year: "numeric"
            })}
        </p>
    `;

    document.getElementById("viewReviewModal").classList.add("show");
}

document.getElementById("closeViewReview").addEventListener("click", () => {
    document.getElementById("viewReviewModal").classList.remove("show");
});

renderDetail();