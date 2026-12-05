document.addEventListener("DOMContentLoaded", function () {

    // SIDEBAR
    const menuBtn = document.getElementById("menuBtn");
    const closeBtn = document.getElementById("closeBtn");
    const sidebar = document.getElementById("sidebar");
    const overlay = document.getElementById("overlay");

    function openSidebar() {
        sidebar?.classList.add("active");
        overlay?.classList.add("active");
        document.body.style.overflow = "hidden";
    }

    function closeSidebar() {
        sidebar?.classList.remove("active");
        overlay?.classList.remove("active");
        document.body.style.overflow = "";
    }

    menuBtn?.addEventListener("click", openSidebar);
    closeBtn?.addEventListener("click", closeSidebar);
    overlay?.addEventListener("click", closeSidebar);

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") closeSidebar();
    });


    // HERO SLIDER
    const slider = document.querySelector(".hero-slider");
    const track = document.querySelector(".slides");
    const slides = document.querySelectorAll(".slide");

    if (slider && track && slides.length > 1) {
        let currentSlide = 0;
        let direction = 1;
        let slideTimer;

        function showSlide(index) {
            currentSlide = index;
            track.style.transform =
                `translateX(-${currentSlide * slider.clientWidth}px)`;
        }

        function autoSlide() {
            let nextSlide = currentSlide + direction;

            if (nextSlide >= slides.length) {
                direction = -1;
                nextSlide = slides.length - 2;
            }

            if (nextSlide < 0) {
                direction = 1;
                nextSlide = 1;
            }

            showSlide(nextSlide);
        }

        function startAutoSlide() {
            clearInterval(slideTimer);
            slideTimer = setInterval(autoSlide, 3000);
        }

        let startX = 0;
        let isDragging = false;

        slider.addEventListener("pointerdown", function (e) {
            if (e.target.closest("a")) return;
            startX = e.clientX;
            isDragging = true;
        });

        slider.addEventListener("pointerup", function (e) {
            if (!isDragging) return;

            const distance = e.clientX - startX;

            if (Math.abs(distance) > 50) {
                if (distance < 0 && currentSlide < slides.length - 1) {
                    direction = 1;
                    showSlide(currentSlide + 1);
                }

                if (distance > 0 && currentSlide > 0) {
                    direction = -1;
                    showSlide(currentSlide - 1);
                }

                startAutoSlide();
            }

            isDragging = false;
        });

        slider.addEventListener("pointercancel", function () {
            isDragging = false;
        });

        window.addEventListener("resize", function () {
            showSlide(currentSlide);
        });

        startAutoSlide();
    }


    // CAROUSEL REKOMENDASI (LOOP TANPA HABIS)
    const vendorList = document.getElementById("vendorList");
    const nextBtn = document.getElementById("nextVendor");
    const prevBtn = document.getElementById("prevVendor");

    if (vendorList && nextBtn && prevBtn) {

        const originals = Array.from(vendorList.querySelectorAll(".vendor-card"));
        const total = originals.length;

        function cloneSet() {
            return originals.map(function (card) {
                const clone = card.cloneNode(true);
                clone.setAttribute("aria-hidden", "true");
                return clone;
            });
        }

        // set sebelum + set sesudah => total 3 set (1-8, 1-8, 1-8)
        cloneSet().forEach(function (c) {
            vendorList.insertBefore(c, originals[0]);
        });
        cloneSet().forEach(function (c) {
            vendorList.appendChild(c);
        });

        let step = 0;
        let setWidth = 0;

        function measure() {
            const cards = vendorList.querySelectorAll(".vendor-card");
            step = cards[1].offsetLeft - cards[0].offsetLeft;
            setWidth = step * total;
        }

        function jumpTo(pos) {
            vendorList.style.scrollBehavior = "auto";
            vendorList.scrollLeft = pos;
            vendorList.style.scrollBehavior = "";
        }

        function normalize() {
            if (vendorList.scrollLeft >= setWidth * 2) {
                jumpTo(vendorList.scrollLeft - setWidth);
            } else if (vendorList.scrollLeft < setWidth) {
                jumpTo(vendorList.scrollLeft + setWidth);
            }
        }

        function init() {
            measure();
            // mulai dari kartu ke-7 di set tengah: 7, 8, 1, 2, 3, ...
            jumpTo(setWidth + (total - 2) * step);
        }

        nextBtn.addEventListener("click", function () {
            normalize();
            vendorList.scrollBy({ left: step, behavior: "smooth" });
        });

        prevBtn.addEventListener("click", function () {
            normalize();
            vendorList.scrollBy({ left: -step, behavior: "smooth" });
        });

        let scrollTimer;
        vendorList.addEventListener("scroll", function () {
            clearTimeout(scrollTimer);
            scrollTimer = setTimeout(normalize, 120);
        });

        window.addEventListener("load", init);
        window.addEventListener("resize", init);
        init();
    }

});   /* <-- penutup DOMContentLoaded yang sebelumnya hilang */
document.querySelectorAll(".login-redirect").forEach(link => {
    link.addEventListener("click", function (e) {
        e.preventDefault();

        window.location.href = window.innerWidth <= 768
            ? "login-mobile.html"
            : "login.html";
    });
});