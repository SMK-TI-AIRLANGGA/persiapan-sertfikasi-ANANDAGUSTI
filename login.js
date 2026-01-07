function createAccount() {
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;
    const message = document.getElementById("message");

    if (username === "" || password === "") {
        message.textContent = "Username dan password tidak boleh kosong";
        return;
    }

    localStorage.setItem(username, password);
    message.textContent = "Akun berhasil dibuat";
}

function login() {
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;
    const message = document.getElementById("message");

    const storedPassword = localStorage.getItem(username);

    if (storedPassword === password && storedPassword !== null) {
        localStorage.setItem("loggedInUser", username);
        window.location.href = "aset/index.html";
    } else {
        message.textContent = "Username atau password salah";
    }
}
