document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("loginForm");
    const email = document.getElementById("email");
    const password = document.getElementById("password");
    const toggle = document.getElementById("togglePassword");
    const alertBox = document.getElementById("loginAlert");

    if (!form) return;

    // Lihat / sembunyikan password
    toggle.addEventListener("click", function () {
        const show = password.type === "password";
        password.type = show ? "text" : "password";
        toggle.textContent = show ? "Sembunyikan" : "Lihat";
        toggle.setAttribute("aria-label",
            show ? "Sembunyikan password" : "Tampilkan password");
    });

    function showError(message, field) {
        alertBox.textContent = message;
        alertBox.hidden = false;
        email.classList.remove("invalid");
        password.classList.remove("invalid");
        if (field) {
            field.classList.add("invalid");
            field.focus();
        }
    }

    form.addEventListener("submit", function (e) {
        const emailValue = email.value.trim();
        const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue);

        if (!emailValue) {
            e.preventDefault();
            showError("Email wajib diisi.", email);
            return;
        }

        if (!emailOk) {
            e.preventDefault();
            showError("Format email tidak valid.", email);
            return;
        }

        if (password.value.length < 6) {
            e.preventDefault();
            showError("Password minimal 6 karakter.", password);
            return;
        }

        // Lolos validasi: form dikirim ke alamat pada atribut action.
        alertBox.hidden = true;
    });

    // Hapus tanda error saat pengguna mengetik lagi
    [email, password].forEach(function (input) {
        input.addEventListener("input", function () {
            input.classList.remove("invalid");
            alertBox.hidden = true;
        });
    });

});