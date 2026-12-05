document.addEventListener("DOMContentLoaded", function () {

   const pelaminan = PELAMINAN;

    /* ========= NAMA PENGGUNA =========
       Sementara diisi manual. Nanti ambil dari backend / sesi login. */
    const userFullName = "Davina Salsabila";

    document.getElementById("userName").textContent = userFullName + "!";
    document.getElementById("userShort").textContent = userFullName;
    document.getElementById("avatar").textContent = userFullName.charAt(0).toUpperCase();

    /* ========= MENU PROFIL ========= */
    const userBtn = document.getElementById("userBtn");
    const userDropdown = document.getElementById("userDropdown");

    function closeUserMenu() {
        userDropdown.hidden = true;
        userBtn.setAttribute("aria-expanded", "false");
    }

    userBtn.addEventListener("click", function (e) {
        e.stopPropagation();
        const open = userDropdown.hidden;
        userDropdown.hidden = !open;
        userBtn.setAttribute("aria-expanded", String(open));
    });

    document.addEventListener("click", closeUserMenu);

    document.addEventListener("keydown", function (e) {
        if (e.key === "Escape") closeUserMenu();
    });

    /* ========= FORMAT ========= */
    function rupiah(n) {
        return "Rp. " + Number(n).toLocaleString("id-ID");
    }

    /* ========= RENDER KARTU ========= */
    const grid = document.getElementById("recoGrid");
    const empty = document.getElementById("recoEmpty");
    const resetBtn = document.getElementById("resetBtn");

   function cardHTML(p) {
    return `
        <a class="card" href="detail.html?id=${p.id}">
            <div class="card-photo">
                <img src="${p.foto}" alt="${p.nama}" loading="lazy">
            </div>

            <h3>${p.nama}</h3>

            <div class="card-rating">
                <span class="star">★</span>
                ${p.rating.toString().replace(".", ",")}
                <small>(${p.ulasan.toLocaleString("id-ID")} ulasan)</small>
            </div>

            <div class="card-loc">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z"/>
                    <circle cx="12" cy="9.5" r="2.5"/>
                </svg>
                ${p.lokasi}, Palembang
            </div>

            <div class="card-price">
                ${rupiah(p.harga)}
            </div>
        </a>
    `;
}
    function render(list) {
        grid.innerHTML = list.map(cardHTML).join("");
        empty.hidden = list.length > 0;
    }

    /* ========= PENCARIAN ========= */
    const fCari = document.getElementById("fCari");

    function applySearch() {
        const kata = fCari.value.trim().toLowerCase();

        const hasil = pelaminan.filter(function (p) {
            return (p.nama + " " + p.kota).toLowerCase().indexOf(kata) !== -1;
        });

        resetBtn.hidden = kata === "";
        render(hasil);
    }

    document.getElementById("searchForm").addEventListener("submit", function (e) {
        e.preventDefault();
        applySearch();
    });

    resetBtn.addEventListener("click", function () {
        fCari.value = "";
        applySearch();
    });

    render(pelaminan);
});
/* ========= HAMBURGER SIDEBAR ========= */

const hamburgerBtn = document.getElementById("hamburgerBtn");
const sidebar = document.querySelector(".sidebar");
const sidebarOverlay = document.getElementById("sidebarOverlay");

function toggleSidebar() {
    sidebar.classList.toggle("open");
    sidebarOverlay.classList.toggle("show");
}

function closeSidebar() {
    sidebar.classList.remove("open");
    sidebarOverlay.classList.remove("show");
}

hamburgerBtn.addEventListener("click", toggleSidebar);
sidebarOverlay.addEventListener("click", closeSidebar);

document.querySelectorAll(".sidebar-link").forEach(function(link) {
    link.addEventListener("click", closeSidebar);
});