document.addEventListener("DOMContentLoaded", function () {

    const card = document.getElementById("authCard");
    if (!card) return;

    /* ========= ANIMASI PINDAH HALAMAN LOGIN <-> DAFTAR ========= */

    const mode = card.dataset.mode;           // "login" atau "register"
    const SLIDE_MS = 750;                     // samakan dengan 0.75s di .slider-panel

    // layout tumpuk (HP/tablet portrait/HP landscape) tidak punya animasi geser
    const stacked = window.matchMedia(
        "(max-width: 900px), (max-height: 520px) and (orientation: landscape)"
    );
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    document.querySelectorAll(".panel-btn").forEach(function (link) {
        link.addEventListener("click", function (e) {
            // biarkan Ctrl/Cmd+klik (buka tab baru) bekerja normal
            if (e.ctrlKey || e.metaKey || e.shiftKey || e.button !== 0) return;

            const target = link.getAttribute("href");

            if (stacked.matches || reduced.matches) return; // langsung pindah

            e.preventDefault();
            if (card.classList.contains("is-leaving")) return;
            card.classList.add("is-leaving");

            // jalankan animasi ke mode tujuan
            card.classList.toggle("is-register", link.dataset.go === "register");

            setTimeout(function () {
                window.location.href = target;
            }, SLIDE_MS);
        });
    });

    // Tombol Back: halaman bisa dipulihkan dari cache dalam keadaan setengah animasi
    window.addEventListener("pageshow", function (e) {
        if (e.persisted) {
            card.classList.remove("is-leaving");
            card.classList.toggle("is-register", mode === "register");
        }
    });

    /* ========= UTILITAS UMUM ========= */

    // Lihat / sembunyikan password
    document.querySelectorAll(".eye").forEach(function (btn) {
        btn.addEventListener("click", function () {
            const input = document.getElementById(btn.dataset.target);
            const show = input.type === "password";
            input.type = show ? "text" : "password";
            btn.textContent = show ? "Sembunyikan" : "Lihat";
        });
    });

    function makeValidator(form, alertBox) {
        function setError(input, message) {
            const box = input.closest(".input");
            const el = form.querySelector('[data-error-for="' + input.name + '"]');
            if (el) el.textContent = message;
            if (box) box.classList.toggle("invalid", Boolean(message));
        }

        function reset() {
            form.querySelectorAll("input[name]").forEach(function (i) {
                if (i.closest(".input")) setError(i, "");
            });
            alertBox.hidden = true;
        }

        function finish(firstInvalid) {
            if (!firstInvalid) return true;
            alertBox.textContent = "Mohon periksa kembali data yang kamu isi.";
            alertBox.hidden = false;
            firstInvalid.focus();
            return false;
        }

        form.querySelectorAll(".input input").forEach(function (input) {
            input.addEventListener("input", function () { setError(input, ""); });
        });

        return { setError: setError, reset: reset, finish: finish };
    }

    const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const PHONE_RE = /^(\+62|62|0)8[1-9][0-9]{6,11}$/;

    /* ========= VALIDASI LOGIN ========= */

    const loginForm = document.getElementById("loginForm");
    const loginAlert = document.getElementById("loginAlert");

    if (loginForm) {
        const v = makeValidator(loginForm, loginAlert);
        const identifier = loginForm.elements["identifier"];
        const password = loginForm.elements["password"];

        loginForm.addEventListener("submit", function (e) {
            e.preventDefault();
            v.reset();
            let first = null;
            function fail(input, msg) {
                v.setError(input, msg);
                if (!first) first = input;
            }

            const id = identifier.value.trim();
            if (!id) {
                fail(identifier, "Email atau nomor WhatsApp wajib diisi.");
            } else if (id.indexOf("@") !== -1) {
                if (!EMAIL_RE.test(id)) fail(identifier, "Format email tidak valid.");
            } else if (!PHONE_RE.test(id.replace(/[\s-]/g, ""))) {
                fail(identifier, "Nomor tidak valid. Contoh: 081234567890");
            }

            if (!password.value) fail(password, "Password wajib diisi.");

            if (v.finish(first)) {
                // Jika valid, arahkan ke dashboard
                window.location.href = "dashboard-pelanggan.html";
            }
        });
    }

    /* ========= VALIDASI DAFTAR ========= */

    const regForm = document.getElementById("registerForm");
    const regAlert = document.getElementById("registerAlert");

    if (regForm) {
        const v = makeValidator(regForm, regAlert);
        const nama = regForm.elements["nama"];
        const email = regForm.elements["email"];
        const telepon = regForm.elements["telepon"];
        const password = regForm.elements["password"];
        const konfirmasi = regForm.elements["konfirmasi"];

        regForm.addEventListener("submit", function (e) {
            v.reset();
            let first = null;
            function fail(input, msg) {
                v.setError(input, msg);
                if (!first) first = input;
            }

            if (nama.value.trim().length < 3) {
                fail(nama, "Nama lengkap minimal 3 karakter.");
            }

            const em = email.value.trim();
            if (!em) fail(email, "Email wajib diisi.");
            else if (!EMAIL_RE.test(em)) fail(email, "Format email tidak valid.");

            const hp = telepon.value.replace(/[\s-]/g, "");
            if (!hp) fail(telepon, "Nomor WhatsApp wajib diisi.");
            else if (!PHONE_RE.test(hp)) fail(telepon, "Nomor tidak valid. Contoh: 081234567890");

            if (password.value.length < 8) {
                fail(password, "Password minimal 8 karakter.");
            } else if (!/\d/.test(password.value) || !/[A-Za-z]/.test(password.value)) {
                fail(password, "Password harus berisi huruf dan angka.");
            }

            if (!konfirmasi.value) {
                fail(konfirmasi, "Konfirmasi password wajib diisi.");
            } else if (konfirmasi.value !== password.value) {
                fail(konfirmasi, "Konfirmasi password tidak sama.");
            }

            if (!v.finish(first)) e.preventDefault();
        });

                       /* ========= PILIH ROLE PENDAFTARAN ========= */

        const halamanIni = window.location.pathname.indexOf("daftar-vendor") !== -1
            ? "vendor"
            : "pelanggan";

        document.querySelectorAll('input[name="role"]').forEach(function (option) {
            option.addEventListener("change", function () {
                if (this.value === "vendor" && halamanIni !== "vendor") {
                    window.location.href = "daftar-vendor.html";
                } else if (this.value === "pelanggan" && halamanIni !== "pelanggan") {
                    window.location.href = "register.html";
                }
            });
        });

        // Tombol Back: samakan pilihan dengan halaman yang sedang dibuka
        window.addEventListener("pageshow", function () {
            const radio = document.querySelector(
                'input[name="role"][value="' + halamanIni + '"]'
            );
            if (radio) radio.checked = true;
        });
    }   // tutup if (regForm)

});     // tutup DOMContentLoaded