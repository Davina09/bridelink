/* =========================
   HALAMAN PENCARIAN
   Data pelaminan diambil dari pelaminan.js (const PELAMINAN)
========================= */

/* Daftar kecamatan di Kota Palembang (untuk filter Lokasi) */
const KECAMATAN_PALEMBANG = [
    "Alang-Alang Lebar",
    "Bukit Kecil",
    "Gandus",
    "Ilir Barat I",
    "Ilir Barat II",
    "Ilir Timur I",
    "Ilir Timur II",
    "Ilir Timur III",
    "Jakabaring",
    "Kalidoni",
    "Kemuning",
    "Kertapati",
    "Plaju",
    "Sako",
    "Seberang Ulu I",
    "Seberang Ulu II",
    "Sematang Borang",
    "Sukarami"
];

const FOTO_CADANGAN = "hero-1.jpg";

/* Kategori bawaan (digabung dengan kategori yang ada di data) */
const KATEGORI_BAWAAN = ["Elegan", "Modern", "Tradisional", "Rustic", "Minimalis", "Mewah"];

/* ---- NORMALISASI DATA ----
   Supaya filter tetap jalan walau harga ditulis "Rp. 20.000.000" (teks)
   atau nama field sedikit berbeda.                                      */
/* Cari array data pelaminan, walau nama variabelnya sedikit berbeda */
function ambilData() {
    const kandidat = [
        () => PELAMINAN,
        () => pelaminan,
        () => dataPelaminan,
        () => DATA_PELAMINAN,
        () => daftarPelaminan
    ];

    for (const ambil of kandidat) {
        try {
            const v = ambil();
            if (Array.isArray(v) && v.length) return v;
        } catch (e) { /* variabel tidak ada, coba berikutnya */ }
    }
    return [];
}

const DATA_MENTAH = ambilData();

/* Pesan yang membantu jika data tidak terbaca */
function pesanData() {
    let pesan = "Data pelaminan tidak terbaca. Pastikan pelaminan.js satu folder dengan cari.html, dimuat sebelum cari.js, dan diawali dengan: const PELAMINAN = [";
    if (window.__gagalMuat) pesan += " | File tidak ditemukan: " + window.__gagalMuat;
    if (window.__errData)   pesan += " | Error di file: " + window.__errData;
    return pesan;
}

function keAngka(v) {
    if (typeof v === "number") return v;
    const d = String(v ?? "").replace(/\D/g, "");
    return d ? Number(d) : 0;
}

const DATA = DATA_MENTAH.map((p, i) => {
    const id = p.id ?? i + 1;
    return {
        id,
        vendor:   String(p.vendor ?? p.namaVendor ?? p.nama_vendor ?? ""),
        nama:     String(p.nama ?? p.namaPelaminan ?? p.nama_pelaminan ?? ""),
        kategori: String(p.kategori ?? p.category ?? p.tema ?? "").trim(),
        rating:   Number(String(p.rating ?? 0).replace(",", ".")) || 0,
        ulasan:   keAngka(p.ulasan ?? p.review ?? 0),
        lokasi:   String(p.lokasi ?? p.kota ?? "").trim(),
        harga:    keAngka(p.harga ?? p.price),
        foto:     p.foto ?? p.gambar ?? p.image ?? FOTO_CADANGAN,
        detail:   p.detail ?? "detail" + id + ".html",
        booked:   Array.isArray(p.booked) ? p.booked : []
    };
});

const sama = (a, b) => String(a).trim().toLowerCase() === String(b).trim().toLowerCase();

/* ---- ELEMEN ---- */
const $ = (id) => document.getElementById(id);

const fKata     = $("fKata");
const fTanggal  = $("fTanggal");
const fLokasi   = $("fLokasi");
const fKategori = $("fKategori");
const srList    = $("srList");
const srEmpty   = $("srEmpty");
const srCount   = $("srCount");
const srHasil   = $("srHasil");
const srHint    = $("srHint");
const btnReset  = $("btnReset");

/* Elemen filter harga */
const wrapHarga  = $("wrapHarga");
const btnHarga   = $("btnHarga");
const panelHarga = $("panelHarga");
const fMin       = $("fMin");
const fMax       = $("fMax");
const errHarga   = $("errHarga");

/* Nilai harga yang sedang diterapkan (null = tidak dibatasi) */
let hargaMin = null;
let hargaMax = null;

/* ---- UTIL ---- */
const rupiah = (n) => "Rp. " + n.toLocaleString("id-ID");
const koma   = (n) => n.toFixed(1).replace(".", ",");

function esc(teks) {
    const d = document.createElement("div");
    d.textContent = teks;
    return d.innerHTML;
}

/* "10.000.000" -> 10000000, kosong -> null */
function angka(teks) {
    const digit = String(teks).replace(/\D/g, "");
    return digit ? Number(digit) : null;
}

/* 10000000 -> "Rp 10 jt", 500000 -> "Rp 500 rb" */
function ringkas(n) {
    if (n >= 1000000) return "Rp " + (n / 1000000).toLocaleString("id-ID", { maximumFractionDigits: 1 }) + " jt";
    if (n >= 1000)    return "Rp " + (n / 1000).toLocaleString("id-ID", { maximumFractionDigits: 0 }) + " rb";
    return "Rp " + n;
}

/* ---- ISI OPSI LOKASI & KATEGORI ---- */
function tambahOpsi(select, daftar) {
    daftar.forEach((v) => {
        const o = document.createElement("option");
        o.value = v;
        o.textContent = v;
        select.appendChild(o);
    });
}

tambahOpsi(fLokasi, KECAMATAN_PALEMBANG);
tambahOpsi(fKategori, [...new Set([...KATEGORI_BAWAAN, ...DATA.map((p) => p.kategori).filter(Boolean)])]);

/* ---- FILTER HARGA (ketik min / maks) ---- */

/* Format ribuan otomatis saat mengetik */
[fMin, fMax].forEach((el) => {
    el.addEventListener("input", () => {
        const n = angka(el.value);
        el.value = n === null ? "" : n.toLocaleString("id-ID");
        errHarga.hidden = true;
    });

    el.addEventListener("keydown", (e) => {
        if (e.key === "Enter") terapkanHarga();
    });
});

function bukaPanel(buka) {
    panelHarga.hidden = !buka;
    btnHarga.setAttribute("aria-expanded", String(buka));
}

function terapkanHarga() {
    const min = angka(fMin.value);
    const max = angka(fMax.value);

    if (min !== null && max !== null && max < min) {
        errHarga.hidden = false;
        return;
    }

    hargaMin = min;
    hargaMax = max;
    errHarga.hidden = true;
    bukaPanel(false);
    perbaruiPil();
    segarkan();
}

function resetHarga() {
    hargaMin = null;
    hargaMax = null;
    fMin.value = "";
    fMax.value = "";
    errHarga.hidden = true;
    perbaruiPil();
}

btnHarga.addEventListener("click", () => bukaPanel(panelHarga.hidden));
$("btnHargaOk").addEventListener("click", terapkanHarga);
$("btnHargaReset").addEventListener("click", () => { resetHarga(); segarkan(); });

/* Tutup panel saat klik di luar atau tekan Esc */
document.addEventListener("click", (e) => {
    if (!wrapHarga.contains(e.target)) bukaPanel(false);
});

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") bukaPanel(false);
});

/* ---- TEKS & WARNA PIL FILTER ---- */
const PIL = [
    { input: fTanggal,  wrap: $("wrapTanggal"),  label: "Tanggal" },
    { input: fLokasi,   wrap: $("wrapLokasi"),   label: "Lokasi" },
    { input: fKategori, wrap: $("wrapKategori"), label: "Kategori" }
];

function teksHarga() {
    if (hargaMin !== null && hargaMax !== null) return ringkas(hargaMin) + " - " + ringkas(hargaMax);
    if (hargaMin !== null) return "Min " + ringkas(hargaMin);
    if (hargaMax !== null) return "Maks " + ringkas(hargaMax);
    return "Range Harga";
}

function perbaruiPil() {
    PIL.forEach(({ input, wrap, label }) => {
        const teks = wrap.querySelector(".sr-filter-text");
        let tampil = label;

        if (input.value) {
            if (input.type === "date") {
                tampil = new Date(input.value + "T00:00:00").toLocaleDateString("id-ID", {
                    day: "numeric", month: "short", year: "numeric"
                });
            } else {
                tampil = input.options[input.selectedIndex].textContent;
            }
        }

        teks.textContent = tampil;
        wrap.classList.toggle("active", Boolean(input.value));
    });

    /* Pil harga */
    wrapHarga.querySelector(".sr-filter-text").textContent = teksHarga();
    wrapHarga.classList.toggle("active", hargaMin !== null || hargaMax !== null);
}

/* ---- FILTER ---- */
function cocok(p) {
    const kata = fKata.value.trim().toLowerCase();

    if (kata && !(p.nama + " " + p.vendor + " " + p.lokasi + " " + p.kategori).toLowerCase().includes(kata)) return false;

    if (hargaMin !== null && p.harga < hargaMin) return false;
    if (hargaMax !== null && p.harga > hargaMax) return false;

    if (fTanggal.value && p.booked.includes(fTanggal.value)) return false;
    if (fLokasi.value   && !sama(p.lokasi,   fLokasi.value))   return false;
    if (fKategori.value && !sama(p.kategori, fKategori.value)) return false;

    return true;
}

function kartu(p) {
    return `
        <a class="sr-card" href="${esc(p.detail)}">
            <div class="sr-photo">
                <span class="sr-badge">${esc(p.kategori)}</span>
                <img src="${esc(p.foto)}" alt="${esc(p.nama)}" loading="lazy"
                     onerror="if(!this.dataset.x){this.dataset.x=1;this.src='${FOTO_CADANGAN}';}">
            </div>

            <div class="sr-info">
                <h3>${esc(p.nama)}</h3>
                <p class="sr-vendor">oleh ${esc(p.vendor)}</p>

                <p class="sr-loc">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/>
                        <circle cx="12" cy="9.5" r="2.5"/>
                    </svg>
                    ${esc(p.lokasi)}
                </p>

                <p class="sr-rating">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>
                    </svg>
                    <strong>${koma(p.rating)}</strong>
                    <small>(${p.ulasan} ulasan)</small>
                </p>

                <p class="sr-from">Harga mulai dari</p>
                <p class="sr-price">${rupiah(p.harga)}</p>
            </div>
        </a>`;
}

/* Jika hasil sedang tampil, perubahan filter langsung memperbarui hasil */
function segarkan() {
    if (!srHasil.hidden) cari();
}

/* Dijalankan hanya saat tombol Cari ditekan (atau Enter) */
function cari() {
    perbaruiPil();

    const hasil = DATA.filter(cocok);

    srList.innerHTML = hasil.map(kartu).join("");
    srEmpty.textContent = DATA.length
        ? "Belum ada pelaminan yang cocok. Coba ubah kata kunci atau filter."
        : pesanData();
    srEmpty.hidden = hasil.length > 0;
    srCount.textContent = hasil.length ? "(" + hasil.length + " vendor)" : "";

    if (srHint) srHint.hidden = true;
    srHasil.hidden = false;
}

/* Kembali ke tampilan awal (belum mencari) */
function resetHalaman() {
    fKata.value = "";
    PIL.forEach(({ input }) => { input.value = ""; });
    resetHarga();

    srList.innerHTML = "";
    srHasil.hidden = true;
    if (srHint) srHint.hidden = false;
}

/* ---- EVENT ---- */
$("btnCari").addEventListener("click", cari);

fKata.addEventListener("keydown", (e) => {
    if (e.key === "Enter") cari();
});

/* Mengubah filter hanya memperbarui tampilan pil, hasil menunggu tombol Cari */
PIL.forEach(({ input }) => input.addEventListener("change", () => { perbaruiPil(); segarkan(); }));

/* Buka kalender saat pil tanggal diklik (Firefox/Safari) */
fTanggal.addEventListener("click", () => {
    try { fTanggal.showPicker(); } catch (e) { /* abaikan */ }
});

btnReset.addEventListener("click", resetHalaman);

/* Kata kunci dari URL, mis. cari.html?q=elegan -> langsung mencari */
const q = new URLSearchParams(location.search).get("q");
if (q) {
    fKata.value = q;
    cari();
}
