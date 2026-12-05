document.addEventListener("DOMContentLoaded", function () {

    // =========================================
    // 1. AMBIL DATA BERDASARKAN ID URL
    // =========================================

    const params = new URLSearchParams(window.location.search);
    const pelaminanId = Number(params.get("id"));

    const vendor = PELAMINAN.find(item => item.id === pelaminanId);
    const config = DETAIL_PELAMINAN[pelaminanId];

    if (!vendor || !config) {
        document.querySelector(".detail-container").innerHTML = `
            <h2>Data pelaminan tidak ditemukan.</h2>
            <a href="cari.html">Kembali ke pencarian</a>
        `;
        return;
    }

    // =========================================
    // 2. ELEMEN HTML
    // =========================================

    const packageList = document.getElementById("packageList");
    const addonList = document.getElementById("addonList");
    const facilityList = document.getElementById("facilityList");

    let selectedPackage = null;
    let selectedDate = "";
    let addonQuantities = {};

    let calendarDate = new Date();
    calendarDate.setDate(1);

    // =========================================
    // 3. FORMAT RUPIAH
    // =========================================

    function rupiah(value) {
        return "Rp" + Number(value).toLocaleString("id-ID");
    }

    // =========================================
    // 4. TAMPILKAN IDENTITAS VENDOR
    // =========================================

    document.getElementById("vendorName").textContent = vendor.vendor;

    document.getElementById("vendorCategory").textContent =
        vendor.kategori;

    document.getElementById("vendorLocation").textContent =
        "📍 " + vendor.lokasi + ", Palembang";

    document.getElementById("vendorRating").textContent =
        `⭐ ${vendor.rating.toFixed(1).replace(".", ",")} (${vendor.ulasan.toLocaleString("id-ID")} ulasan)`;

    document.getElementById("mainPhoto").src = vendor.foto;
    document.getElementById("mainPhoto").alt = vendor.nama;

    // =========================================
    // 5. DESKRIPSI VENDOR
    // =========================================

    document.getElementById("vendorDescription").textContent =
        config.description;

    // =========================================
    // 6. FASILITAS VENDOR
    // =========================================

    facilityList.innerHTML = "";

    config.facilities.forEach(facility => {

        const item = document.createElement("div");

        item.className = "facility-item";
        item.textContent = facility;

        facilityList.appendChild(item);

    });

    // =========================================
    // 7. TAMPILKAN PAKET PELAMINAN
    // =========================================

    function tampilkanPaket() {

        packageList.innerHTML = "";

        config.packages.forEach((paket, index) => {

            const card = document.createElement("div");

            card.className = "package-card";

            card.innerHTML = `
                <h3>${paket.name}</h3>

                <strong class="package-price">
                    ${rupiah(paket.price)}
                </strong>

                <p class="package-description">
                    ${paket.description}
                </p>

                <ul>
                    ${paket.features.map(f => `
                        <li>${f}</li>
                    `).join("")}
                </ul>

                <button type="button" class="package-select">
                    Pilih Paket
                </button>
            `;

            const button = card.querySelector("button");

            button.addEventListener("click", () => {

                selectedPackage = paket;

                document.querySelectorAll(".package-card").forEach(el => {
                    el.classList.remove("active");
                    el.querySelector("button").textContent = "Pilih Paket";
                });

                card.classList.add("active");
                button.textContent = "Paket Dipilih";

                perbaruiRingkasan();

            });

            packageList.appendChild(card);

            if (index === 0) {
                button.click();
            }

        });

    }

    // =========================================
    // 8. TAMBAHAN LAYANAN
    // SISTEM JUMLAH SEPERTI KODE LAMA
    // =========================================

    function tampilkanTambahan() {

        addonList.innerHTML = "";

        const addons = config.addons || [];

        if (addons.length === 0) {
            addonList.innerHTML =
                "<p>Vendor ini tidak menyediakan layanan tambahan.</p>";
            return;
        }

        addons.forEach((item, index) => {

            const card = document.createElement("div");

            card.className = "addon-card";

            const satuan = item.satuan || item.unit || "paket";
            const min = Number(item.min ?? 0);
            const max = Number(item.max ?? 1);
            const kelipatan = Number(item.kelipatan ?? item.step ?? 1);

            addonQuantities[index] = 0;

            card.innerHTML = `
                <div class="addon-info">
                    <strong>${item.name}</strong>
                    <small>${rupiah(item.price)} / ${satuan}</small>
                </div>

                <div class="addon-controls">
                    <label>Jumlah (${satuan})</label>

                    <input
                        type="number"
                        class="addon-quantity"
                        min="${min}"
                        max="${max}"
                        step="${kelipatan}"
                        value="0"
                    >
                </div>
            `;

            const input = card.querySelector(".addon-quantity");

            // Ketika jumlah diketik
            input.addEventListener("input", () => {

                if (input.value === "") {
                    addonQuantities[index] = 0;
                    card.classList.remove("active");
                    perbaruiRingkasan();
                    return;
                }

                let jumlah = Number(input.value);

                if (!Number.isFinite(jumlah)) jumlah = 0;

                jumlah = Math.max(min, Math.min(max, jumlah));

                addonQuantities[index] = jumlah;

                card.classList.toggle("active", jumlah > 0);

                perbaruiRingkasan();

            });

            // Sesuaikan jumlah dengan kelipatan
            input.addEventListener("change", () => {

                let jumlah = Number(input.value);

                if (!Number.isFinite(jumlah)) jumlah = 0;

                jumlah = Math.max(min, Math.min(max, jumlah));

                if (kelipatan > 0) {
                    jumlah = Math.round(jumlah / kelipatan) * kelipatan;
                }

                jumlah = Math.max(min, Math.min(max, jumlah));

                addonQuantities[index] = jumlah;

                input.value = jumlah;

                card.classList.toggle("active", jumlah > 0);

                perbaruiRingkasan();

            });

            addonList.appendChild(card);

        });

    }

    // =========================================
    // 9. RINGKASAN PESANAN
    // =========================================

    function perbaruiRingkasan() {

        const base = selectedPackage ? selectedPackage.price : 0;

        let total = base;

        document.getElementById("summaryPackage").textContent =
            selectedPackage ? selectedPackage.name : "Belum dipilih";

        document.getElementById("summaryBase").textContent =
            rupiah(base);

        const summaryAddons = document.getElementById("summaryAddons");

        summaryAddons.innerHTML = "";

        (config.addons || []).forEach((item, index) => {

            const qty = Number(addonQuantities[index] || 0);

            const satuan = item.satuan || item.unit || "paket";

            const subtotal = qty * item.price;

            total += subtotal;

            if (qty > 0) {

                const row = document.createElement("div");

                row.className = "summary-row";

                row.innerHTML = `
                    <span>${item.name} (${qty} ${satuan})</span>
                    <strong>${rupiah(subtotal)}</strong>
                `;

                summaryAddons.appendChild(row);

            }

        });

        document.getElementById("summaryDate").textContent =
            selectedDate
                ? formatTanggal(selectedDate)
                : "Belum dipilih";

        document.getElementById("summaryTotal").textContent =
            rupiah(total);

    }

    // =========================================
    // 10. FORMAT TANGGAL
    // =========================================

    function formatTanggal(dateString) {

        return new Date(dateString + "T00:00:00")
            .toLocaleDateString("id-ID", {
                day: "numeric",
                month: "long",
                year: "numeric"
            });

    }

    function tanggalLokal(date) {

        const year = date.getFullYear();

        const month = String(date.getMonth() + 1).padStart(2, "0");

        const day = String(date.getDate()).padStart(2, "0");

        return `${year}-${month}-${day}`;

    }

    // =========================================
    // 11. KALENDER KETERSEDIAAN
    // =========================================

    const calendarDays = document.getElementById("calendarDays");

    const calendarTitle = document.getElementById("calendarTitle");

    const monthNames = [
        "Januari", "Februari", "Maret", "April",
        "Mei", "Juni", "Juli", "Agustus",
        "September", "Oktober", "November", "Desember"
    ];

    function renderCalendar() {

        const year = calendarDate.getFullYear();

        const month = calendarDate.getMonth();

        calendarTitle.textContent =
            `${monthNames[month]} ${year}`;

        calendarDays.innerHTML = "";

        const firstDay = new Date(year, month, 1).getDay();

        const totalDays = new Date(year, month + 1, 0).getDate();

        const today = tanggalLokal(new Date());

        // Hari kosong sebelum tanggal 1
        for (let i = 0; i < firstDay; i++) {

            const empty = document.createElement("span");

            calendarDays.appendChild(empty);

        }

        // Tampilkan tanggal
        for (let day = 1; day <= totalDays; day++) {

            const date = new Date(year, month, day);

            const dateString = tanggalLokal(date);

            const button = document.createElement("button");

            button.type = "button";

            button.className = "calendar-day";

            button.textContent = day;

            const isBooked = vendor.booked.includes(dateString);

            const isPast = dateString < today;

            if (isBooked) {

                button.classList.add("booked");

                button.disabled = true;

                button.title = "Sudah dibooking";

            } else if (isPast) {

                button.classList.add("past");

                button.disabled = true;

                button.title = "Tanggal sudah lewat";

            } else {

                button.title = "Tersedia";

                button.addEventListener("click", () => {

                    selectedDate = dateString;

                    document.getElementById("selectedDateText").textContent =
                        "Tanggal dipilih: " + formatTanggal(selectedDate);

                    renderCalendar();

                    perbaruiRingkasan();

                });

            }

            if (selectedDate === dateString) {

                button.classList.add("selected");

            }

            calendarDays.appendChild(button);

        }

    }

    // =========================================
    // 12. PINDAH BULAN KALENDER
    // =========================================

    document.getElementById("prevMonth").addEventListener("click", () => {

        calendarDate.setMonth(calendarDate.getMonth() - 1);

        renderCalendar();

    });

    document.getElementById("nextMonth").addEventListener("click", () => {

        calendarDate.setMonth(calendarDate.getMonth() + 1);

        renderCalendar();

    });

    
document.getElementById("bookingButton").addEventListener("click", () => {

    if (!selectedPackage) {
        alert("Silakan pilih paket pelaminan terlebih dahulu.");
        return;
    }

    if (!selectedDate) {
        alert("Silakan pilih tanggal acara terlebih dahulu.");
        return;
    }

    const total = selectedPackage.price +
        (config.addons || []).reduce((sum, item, index) => {
            return sum +
                (Number(addonQuantities[index]) || 0) * item.price;
        }, 0);

    const bookingData = {
        vendorId: vendor.id,
        vendor: vendor.vendor,
        namaPelaminan: vendor.nama,
        foto: vendor.foto,
        kategori: vendor.kategori,
        lokasi: vendor.lokasi,

        paket: selectedPackage.name,
        hargaPaket: selectedPackage.price,

        tanggal: selectedDate,

        tambahan: (config.addons || [])
            .map((item, index) => {
                const jumlah = Number(addonQuantities[index]) || 0;
                const satuan = item.satuan || item.unit || "paket";

                if (jumlah <= 0) return null;

                return {
                    nama: item.name,
                    satuan: satuan,
                    jumlah: jumlah,
                    hargaSatuan: item.price,
                    subtotal: jumlah * item.price
                };
            })
            .filter(Boolean),

        total: total
    };

   localStorage.setItem(
    "bookingBrideLink",
    JSON.stringify(bookingData)
);

window.location.href = "pembayaran.html";
    window.location.href = "pembayaran.html";

});


    // =========================================
    // 14. JALANKAN SEMUA FUNGSI
    // =========================================

    tampilkanPaket();

    tampilkanTambahan();

    renderCalendar();

    perbaruiRingkasan();

});