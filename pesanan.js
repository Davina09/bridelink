
const orderList = document.getElementById("orderList");

let daftarPesanan = JSON.parse(
    localStorage.getItem("daftarPesananBrideLink") || "[]"
);

let statusAktif = "Semua";

function rupiah(angka) {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0
    }).format(Number(angka) || 0);
}

function formatTanggal(tanggal) {
    if (!tanggal) return "-";

    return new Date(tanggal + "T00:00:00").toLocaleDateString(
        "id-ID",
        {
            day: "numeric",
            month: "long",
            year: "numeric"
        }
    );
}

function renderPesanan() {
    orderList.innerHTML = "";

    const hasilFilter = statusAktif === "Semua"
        ? daftarPesanan
        : daftarPesanan.filter(item => item.status === statusAktif);

    if (hasilFilter.length === 0) {
        orderList.innerHTML = `
            <div class="empty-state">
                <h3>Belum Ada Pesanan</h3>
                <p>Pesanan pelaminan yang kamu buat akan muncul di sini.</p>
                <a href="cari.html">Cari Pelaminan</a>
            </div>
        `;
        return;
    }

    hasilFilter.forEach(item => {
        const lokasi = [
            item.kota,
            item.kecamatan,
            item.namaTempat,
            item.alamat
        ].filter(Boolean).join(", ");

        const card = document.createElement("article");
        card.className = "order-card";

        const image = document.createElement("img");
        image.className = "order-image";
        image.src = item.foto || "";
        image.alt = item.namaPelaminan || "Foto pelaminan";

        image.onerror = () => {
            image.style.display = "none";
        };

        const content = document.createElement("div");
        content.className = "order-content";

        const top = document.createElement("div");
        top.className = "order-top";

        const heading = document.createElement("div");

        const vendor = document.createElement("p");
        vendor.className = "vendor-name";
        vendor.textContent = item.vendor || "-";

        const product = document.createElement("h2");
        product.className = "product-name";
        product.textContent = item.namaPelaminan || "-";

        heading.append(vendor, product);

        const status = document.createElement("span");
        status.className = "status";
        status.textContent = item.status || "Diproses ";

        if (item.status === "Diproses") status.classList.add("diproses");
        if (item.status === "Selesai") status.classList.add("selesai");
        if (item.status === "Dibatalkan") status.classList.add("dibatalkan");

        top.append(heading, status);

        const details = document.createElement("div");
        details.className = "order-details";

        const fields = [
            ["Nama Pembeli", item.namaPembeli],
            ["Tanggal Acara", formatTanggal(item.tanggal)],
            ["Lokasi Acara", lokasi],
            ["Nama Pengantin", `${item.namaPria || "-"} & ${item.namaWanita || "-"}`],
            ["Paket", item.paket],
            ["Metode Pembayaran", item.metodePembayaran]
        ];

        fields.forEach(([label, value]) => {
            const detail = document.createElement("div");
            detail.className = "detail-item";

            const labelElement = document.createElement("span");
            labelElement.textContent = label;

            const valueElement = document.createElement("strong");
            valueElement.textContent = value || "-";

            detail.append(labelElement, valueElement);
            details.appendChild(detail);
        });

        const bottom = document.createElement("div");
        bottom.className = "order-bottom";

        const total = document.createElement("div");
        total.className = "order-total";

        const totalLabel = document.createElement("span");
        totalLabel.textContent = "Total Pesanan";

        const totalValue = document.createElement("strong");
        totalValue.textContent = rupiah(item.total);

        total.append(totalLabel, totalValue);

        const button = document.createElement("button");
        button.className = "detail-button";
        button.type = "button";
        button.textContent = "Lihat Detail";

        button.addEventListener("click", () => {
            localStorage.setItem(
                "detailPesananAktif",
                JSON.stringify(item)
            );

            window.location.href = "detail-pesanan.html";
        });

        bottom.append(total, button);
        content.append(top, details, bottom);
        card.append(image, content);

        orderList.appendChild(card);
    });
}

// Filter status pesanan
document.querySelectorAll(".tab").forEach(tab => {
    tab.addEventListener("click", () => {
        document.querySelector(".tab.active")?.classList.remove("active");

        tab.classList.add("active");
        statusAktif = tab.dataset.status;

        renderPesanan();
    });
});

renderPesanan();
