
function login() {
    let nama = document.getElementById("nama").value;
    let password = document.getElementById("password").value;

    if (nama == "septiyanti" && password == "12345") {
        document.getElementById("pesan").innerHTML =
        "Login Berhasil! Selamat Datang di Pedagang Smart";
    } else {
        document.getElementById("pesan").innerHTML =
        "Login Gagal!";
    }
}
