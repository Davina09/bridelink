const rupiah = angka =>
    new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0
    }).format(Number(angka) || 0);

// Ambil data pesanan dari browser
const booking = JSON.parse(
    localStorage.getItem("bookingBrideLink") || "null"
);

if (!booking) {
    alert("Data pesanan tidak ditemukan. Silakan pilih pelaminan kembali.");
    window.location.href = "cari.html";
} else {
    document.getElementById("vendorName").textContent = booking.vendor;
    document.getElementById("productName").textContent = booking.namaPelaminan;
    document.getElementById("packageName").textContent = booking.paket;

    document.getElementById("summaryDate").textContent =
        new Date(booking.tanggal + "T00:00:00").toLocaleDateString("id-ID", {
            day: "numeric",
            month: "long",
            year: "numeric"
        });

    document.getElementById("basePrice").textContent = rupiah(booking.hargaPaket);

    const totalAddon = (booking.tambahan || []).reduce(
        (sum, item) => sum + Number(item.subtotal || 0),
        0
    );
    document.getElementById("addonPrice").textContent = rupiah(totalAddon);
    document.getElementById("totalPrice").textContent = rupiah(booking.total);

    if (booking.foto) {
        const photo = document.getElementById("vendorPhoto");
        photo.textContent = "";
        photo.style.backgroundImage = `url("${booking.foto}")`;
        photo.style.backgroundSize = "cover";
        photo.style.backgroundPosition = "center";
    }
}

// Informasi metode pembayaran
const paymentInfo = document.getElementById("paymentInfo");

const paymentDescriptions = {
    "QRIS": "QRIS dipilih. Setelah pembayaran terintegrasi, kode QR akan ditampilkan untuk dipindai.",
    "Transfer Bank": "Transfer Bank dipilih. Setelah pembayaran terintegrasi, pelanggan akan mendapatkan informasi bank dan nomor rekening tujuan.",
    "E-Wallet": "E-Wallet dipilih. Setelah pembayaran terintegrasi, pelanggan akan diarahkan ke proses pembayaran e-wallet.",
    "Kartu Kredit": "Kartu Kredit dipilih. Setelah pembayaran terintegrasi, pelanggan akan diarahkan ke halaman pembayaran kartu yang aman."
};

document.querySelectorAll('input[name="paymentMethod"]').forEach(input => {
    input.addEventListener("change", () => {
        paymentInfo.hidden = false;
        paymentInfo.textContent = paymentDescriptions[input.value];
    });
});

// Submit: simpan pesanan lalu ke pesanan.html
document.getElementById("paymentForm").addEventListener("submit", function (event) {
    event.preventDefault();

    const selectedPayment = document.querySelector(
        'input[name="paymentMethod"]:checked'
    );

    if (!selectedPayment) {
        alert("Silakan pilih metode pembayaran.");
        return;
    }

    const bookingData = JSON.parse(
        localStorage.getItem("bookingBrideLink") || "null"
    );

    if (!bookingData) {
        alert("Data pesanan tidak ditemukan. Silakan pilih pelaminan kembali.");
        return;
    }

    const pesananBaru = {
        id: Date.now(),

        vendorId: bookingData.vendorId,
        vendor: bookingData.vendor,
        namaPelaminan: bookingData.namaPelaminan,
        foto: bookingData.foto,

        paket: bookingData.paket,
        hargaPaket: bookingData.hargaPaket,
        tambahan: bookingData.tambahan || [],
        total: bookingData.total,

        namaPembeli: document.getElementById("buyerName").value.trim(),
        namaPria: document.getElementById("groomName").value.trim(),
        namaWanita: document.getElementById("brideName").value.trim(),

        kota: document.getElementById("city").value.trim(),
        kecamatan: document.getElementById("district").value.trim(),
        namaTempat: document.getElementById("placeName").value.trim(),
        alamat: document.getElementById("fullAddress").value.trim(),
        maps: document.getElementById("mapsLink").value.trim(),

        tanggal: bookingData.tanggal,
        metodePembayaran: selectedPayment.value,
       status: "Diproses"
    };

    const daftarPesanan = JSON.parse(
        localStorage.getItem("daftarPesananBrideLink") || "[]"
    );

    daftarPesanan.unshift(pesananBaru);

    localStorage.setItem(
        "daftarPesananBrideLink",
        JSON.stringify(daftarPesanan)
    );

    window.location.href = "pesanan.html";
});