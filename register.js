document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("registerForm");
    if (!form) return;

    const nama = document.getElementById("nama");
    const email = document.getElementById("email");
    const telepon = document.getElementById("telepon");
    const password = document.getElementById("password");
    const konfirmasi = document.getElementById("konfirmasi");
    const alertBox = document.getElementById("registerAlert");

    // Lihat / sembunyikan password
    document.querySelectorAll(".reg-eye").forEach(function (btn) {
        btn.addEventListener("click", function () {
            const input = document.getElementById(btn.dataset.target);
            const show = input.type === "password";
            input.type = show ? "text" : "password";
            btn.textContent = show ? "Sembunyikan" : "Lihat";
        });
    });

    function setError(input, message) {
        const box = input.closest(".reg-input");
        const el = form.querySelector('[data-error-for="' + input.name + '"]');
        if (el) el.textContent = message;
        if (box) box.classList.toggle("invalid", Boolean(message));
    }

    function validate() {
        let firstInvalid = null;

        function fail(input, message) {
            setError(input, message);
            if (!firstInvalid) firstInvalid = input;
        }

        [nama, email, telepon, password, konfirmasi].forEach(function (i) {
            setError(i, "");
        });
        alertBox.hidden = true;

        if (nama.value.trim().length < 3) {
            fail(nama, "Nama lengkap minimal 3 karakter.");
        }

        const emailValue = email.value.trim();
        if (!emailValue) {
            fail(email, "Email wajib diisi.");
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue)) {
            fail(email, "Format email tidak valid.");
        }

        const hp = telepon.value.replace(/[\s-]/g, "");
        if (!hp) {
            fail(telepon, "Nomor WhatsApp wajib diisi.");
        } else if (!/^(\+62|62|0)8[1-9][0-9]{6,11}$/.test(hp)) {
            fail(telepon, "Nomor tidak valid. Contoh: 081234567890");
        }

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

        if (firstInvalid) {
            alertBox.textContent = "Mohon periksa kembali data yang kamu isi.";
            alertBox.hidden = false;
            firstInvalid.focus();
            return false;
        }
        return true;
    }

    form.addEventListener("submit", function (e) {
        if (!validate()) e.preventDefault();
        // Jika valid, form dikirim ke alamat pada atribut action.
    });

    // Hapus error saat pengguna mengetik lagi
    [nama, email, telepon, password, konfirmasi].forEach(function (input) {
        input.addEventListener("input", function () {
            setError(input, "");
        });
    });

});