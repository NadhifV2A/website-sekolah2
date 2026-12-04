// ===== Mengambil layar kalkulator dari HTML =====
let layar = document.getElementById("layar");

// ===== Variabel untuk mengingat keadaan kalkulator =====
let angkaPertama = null;      // angka sebelum operator ditekan
let operatorDipilih = null;   // +, -, *, atau /
let mulaiAngkaBaru = false;   // apakah angka berikutnya menggantikan layar?


// ===== Saat tombol angka ditekan =====
function tekanAngka(angka) {
    if (layar.textContent === "0" || mulaiAngkaBaru) {
        layar.textContent = angka;
        mulaiAngkaBaru = false;
    } else {
        layar.textContent = layar.textContent + angka;
    }
}


// ===== Saat tombol koma ditekan =====
function tekanKoma() {
    if (mulaiAngkaBaru) {
        layar.textContent = "0";
        mulaiAngkaBaru = false;
    }
    if (!layar.textContent.includes(".")) {
        layar.textContent = layar.textContent + ".";
    }
}


// ===== Saat tombol operator (+ - × ÷) ditekan =====
function tekanOperator(operator) {
    if (layar.textContent === "Error") {
        return;
    }
    if (operatorDipilih !== null && !mulaiAngkaBaru) {
        hitung();
    }
    angkaPertama = parseFloat(layar.textContent);
    operatorDipilih = operator;
    mulaiAngkaBaru = true;
}


// ===== Saat tombol = ditekan =====
function hitung() {
    if (operatorDipilih === null) {
        return;
    }

    let angkaKedua = parseFloat(layar.textContent);
    let hasil;

    if (operatorDipilih === "+") {
        hasil = angkaPertama + angkaKedua;
    } else if (operatorDipilih === "-") {
        hasil = angkaPertama - angkaKedua;
    } else if (operatorDipilih === "*") {
        hasil = angkaPertama * angkaKedua;
    } else if (operatorDipilih === "/") {
        if (angkaKedua === 0) {
            layar.textContent = "Error";
            operatorDipilih = null;
            mulaiAngkaBaru = true;
            return;
        }
        hasil = angkaPertama / angkaKedua;
    }

    // Membulatkan supaya 0.1 + 0.2 tidak menjadi 0.30000000000000004
    hasil = Math.round(hasil * 10000000000) / 10000000000;

    layar.textContent = hasil;
    operatorDipilih = null;
    mulaiAngkaBaru = true;
}


// ===== Saat tombol C ditekan =====
function hapusSemua() {
    layar.textContent = "0";
    angkaPertama = null;
    operatorDipilih = null;
    mulaiAngkaBaru = false;
}