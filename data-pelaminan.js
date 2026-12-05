/* =====================================================
   DATA PELAMINAN BRIDELINK
   Satu sumber data untuk dashboard & halaman pencarian.

   id       : nomor unik
   vendor   : nama vendor
   nama     : nama pelaminan / paket
   kategori : Elegan | Modern | Tradisional | Rustic | Minimalis | Mewah
   rating   : 0 - 5
   ulasan   : jumlah ulasan
   lokasi   : kecamatan / kota
   harga    : harga mulai dari (angka, tanpa titik)
   foto     : nama file gambar (taruh di folder yang sama / sesuaikan path)
   detail   : halaman detail yang dibuka saat kartu diklik
   booked   : tanggal yang sudah penuh, format "YYYY-MM-DD"
===================================================== */

const PELAMINAN = [
    {
        id: 1,
        vendor: "Sylphina Wedding Organizer",
        nama: "Sylphina's Wedding",
        kategori: "Elegan",
        rating: 4.9,
        ulasan: 1234,
        lokasi: "Plaju",
        harga: 20000000,
        foto: "pelaminan-1.jpg",
        detail: "detail.html?id=1",
        booked: ["2026-12-12", "2026-12-19"]
    },
    {
        id: 2,
        vendor: "Dara Decor",
        nama: "Dara Garden Glam",
        kategori: "Modern",
        rating: 4.8,
        ulasan: 856,
        lokasi: "Kemuning",
        harga: 10000000,
        foto: "pelaminan-2.jpg",
       detail: "detail.html?id=2",
        booked: ["2026-12-13"]
    },
    {
        id: 3,
        vendor: "Griya Bunda",
        nama: "Aesan Gede Klasik",
        kategori: "Tradisional",
        rating: 4.7,
        ulasan: 640,
        lokasi: "Sukarami",
        harga: 900000,
        foto: "pelaminan-3.jpg",
        detail: "detail.html?id=3",
        booked: []
    },
    {
        id: 4,
        vendor: "Aurora Wedding Decor",
        nama: "Aurora Pearl White",
        kategori: "Minimalis",
        rating: 4.6,
        ulasan: 412,
        lokasi: "Ilir Barat I",
        harga: 7500000,
        foto: "pelaminan-4.jpg",
      detail: "detail.html?id=4",
        booked: ["2026-12-20"]
    },
    {
        id: 5,
        vendor: "Rumah Kembang",
        nama: "Rustic Meadow",
        kategori: "Rustic",
        rating: 4.8,
        ulasan: 978,
        lokasi: "Kertapati",
        harga: 18000000,
        foto: "pelaminan-5.jpg",
        detail: "detail.html?id=5",
          booked: ["2026-12-21", "2026-12-7", "2026-12-14", "2026-12-28"]
    },
    {
        id: 6,
        vendor: "Emerald Hall Decoration",
        nama: "Emerald Royal Hall",
        kategori: "Mewah",
        rating: 4.9,
        ulasan: 1502,
        lokasi: "Plaju",
        harga: 35000000,
        foto: "pelaminan-6.jpg",
       detail: "detail.html?id=6",
           booked: ["2026-12-21", "2026-12-7", "2026-12-14", "2026-12-28"]
    },
    {
        id: 7,
        vendor: "Lestari Adat Palembang",
        nama: "Songket Lepus Keemasan",
        kategori: "Tradisional",
        rating: 4.5,
        ulasan: 322,
        lokasi: "Seberang Ulu I",
        harga: 8000000,
        foto: "pelaminan-7.jpg",
       detail: "detail.html?id=7",
        booked: []
    },
    {
        id: 8,
        vendor: "Soft Bloom Studio",
        nama: "Soft Bloom Blush",
        kategori: "Modern",
        rating: 4.7,
        ulasan: 721,
        lokasi: "Sukarami",
        harga: 24000000,
        foto: "pelaminan-8.jpg",
       detail: "detail.html?id=8",
        booked: ["2026-12-27"]
    },
    {
        id: 9,
        vendor: "Sylphina Wedding Organizer",
        nama: "Sylphina Ivory Dream",
        kategori: "Elegan",
        rating: 4.8,
        ulasan: 690,
        lokasi: "Ilir Timur II",
        harga: 27000000,
        foto: "pelaminan-9.jpg",
      detail: "detail.html?id=9",
           booked: ["2026-12-21", "2026-12-7", "2026-12-14", "2026-12-28"]
    },
    {
        id: 10,
        vendor: "Dara Decor",
        nama: "Dara Minimal Arch",
        kategori: "Minimalis",
        rating: 4.6,
        ulasan: 305,
        lokasi: "Kemuning",
        harga: 7500000,
        foto: "pelaminan-10.jpg",
        detail: "detail.html?id=10",
           booked: ["2026-12-21", "2026-12-7", "2026-12-14", "2026-12-28"]
    },
    {
        id: 11,
        vendor: "Pesona Nusantara",
        nama: "Pesona Aesan Paksangko",
        kategori: "Tradisional",
        rating: 4.9,
        ulasan: 1120,
        lokasi: "Bukit Kecil",
        harga: 22000000,
        foto: "pelaminan-11.jpg",
        detail: "detail.html?id=11",
           booked: ["2026-12-21", "2026-12-7", "2026-12-14", "2026-12-28"]
    },
    {
        id: 12,
        vendor: "Rumah Kembang",
        nama: "Wildflower Terrace",
        kategori: "Rustic",
        rating: 4.7,
        ulasan: 534,
        lokasi: "Alang-Alang Lebar",
        harga: 13500000,
        foto: "pelaminan-12.jpg",
        detail: "detail.html?id=12",
           booked: ["2026-12-21", "2026-12-7", "2026-12-14", "2026-12-28"]
    },
    {
        id: 13,
        vendor: "Golden Aisle",
        nama: "Golden Palace",
        kategori: "Mewah",
        rating: 4.8,
        ulasan: 887,
        lokasi: "Sako",
        harga: 42000000,
        foto: "pelaminan-13.jpg",
        detail: "detail.html?id=13",
        booked: ["2026-12-21", "2026-12-7", "2026-12-14", "2026-12-28"]
    },
    {
        id: 14,
        vendor: "Aurora Wedding Decor",
        nama: "Aurora Sage Green",
        kategori: "Modern",
        rating: 4.5,
        ulasan: 268,
        lokasi: "Ilir Barat I",
        harga: 16500000,
        foto: "pelaminan-14.jpg",
       detail: "detail.html?id=14",
          booked: ["2026-12-21", "2026-12-7", "2026-12-14", "2026-12-28"]
    },
    {
        id: 15,
        vendor: "Soft Bloom Studio",
        nama: "Peony Whisper",
        kategori: "Elegan",
        rating: 4.9,
        ulasan: 1045,
        lokasi: "Sukarami",
        harga: 30000000,
        foto: "pelaminan-15.jpg",
        detail: "detail.html?id=15",
        booked: ["2026-12-13"]
    },
    {
        id: 16,
        vendor: "Pesona Nusantara",
        nama: "Pesona Simple Adat",
        kategori: "Minimalis",
        rating: 4.4,
        ulasan: 190,
        lokasi: "Seberang Ulu I",
        harga: 6500000,
        foto: "pelaminan-16.jpg",
       detail: "detail.html?id=16",
           booked: ["2026-12-21", "2026-12-7", "2026-12-14", "2026-12-28"]
    }
];