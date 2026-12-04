// ===== Data istilah =====
// Untuk menambah istilah, salin satu blok { ... }, lalu ubah isinya.
const daftarIstilah = [
    {
        istilah: "Algoritma",
        kategori: "Informatika",
        arti: "Langkah-langkah yang berurutan dan logis untuk menyelesaikan suatu masalah."
    },
    {
        istilah: "ASEAN",
        kategori: "IPS",
        arti: "Perhimpunan Bangsa-Bangsa Asia Tenggara, didirikan pada 8 Agustus 1967 di Bangkok, Thailand."
    },
    {
        istilah: "Fotosintesis",
        kategori: "IPA",
        arti: "Proses tumbuhan hijau membuat makanan (glukosa) dari air dan karbon dioksida dengan bantuan cahaya matahari. Proses ini menghasilkan oksigen."
    },
    {
        istilah: "Gaya",
        kategori: "IPA",
        arti: "Tarikan atau dorongan yang dapat mengubah gerak atau bentuk benda. Satuannya adalah newton (N)."
    },
    {
        istilah: "HTML",
        kategori: "Informatika",
        arti: "HyperText Markup Language, bahasa untuk menyusun struktur halaman website. Website kelas ini juga dibuat dengan HTML!"
    },
    {
        istilah: "Pinisi",
        kategori: "Budaya",
        arti: "Kapal layar tradisional khas Bugis-Makassar dari Sulawesi Selatan, terkenal sebagai kapal yang tangguh mengarungi lautan."
    },
    {
        istilah: "Proklamasi",
        kategori: "IPS",
        arti: "Pernyataan kemerdekaan Indonesia yang dibacakan oleh Soekarno didampingi Mohammad Hatta pada 17 Agustus 1945."
    },
    {
        istilah: "Rata-rata (Mean)",
        kategori: "Matematika",
        arti: "Jumlah seluruh nilai data dibagi dengan banyaknya data."
    },
    {
        istilah: "Sel",
        kategori: "IPA",
        arti: "Unit terkecil penyusun tubuh makhluk hidup."
    },
    {
        istilah: "Teks Eksposisi",
        kategori: "Bahasa Indonesia",
        arti: "Teks yang berisi gagasan atau pendapat penulis, disertai fakta dan argumen untuk meyakinkan pembaca."
    },
    {
        istilah: "Teorema Pythagoras",
        kategori: "Matematika",
        arti: "Pada segitiga siku-siku, kuadrat sisi miring sama dengan jumlah kuadrat kedua sisi lainnya: c² = a² + b²."
    }
];


// ===== Mengambil elemen dari HTML =====
const kotakPencarian = document.getElementById("pencarian");
const wadahHasil = document.getElementById("hasil");
const infoJumlah = document.getElementById("jumlah");


// ===== Menampilkan daftar istilah ke halaman =====
function tampilkan(daftar) {
    wadahHasil.innerHTML = "";

    if (daftar.length === 0) {
        wadahHasil.innerHTML = `<p class="kosong">😕 Istilah tidak ditemukan.</p>`;
    }

    for (const item of daftar) {
        wadahHasil.innerHTML += `
            <div class="kartu-istilah">
                <span class="label-kategori">${item.kategori}</span>
                <h3>${item.istilah}</h3>
                <p>${item.arti}</p>
            </div>
        `;
    }

    infoJumlah.textContent = `Menampilkan ${daftar.length} dari ${daftarIstilah.length} istilah`;
}


// ===== Mencari istilah sesuai yang diketik =====
function cari() {
    const kataKunci = kotakPencarian.value.toLowerCase();
    const hasilCari = [];

    for (const item of daftarIstilah) {
        const cocokIstilah = item.istilah.toLowerCase().includes(kataKunci);
        const cocokArti = item.arti.toLowerCase().includes(kataKunci);

        if (cocokIstilah || cocokArti) {
            hasilCari.push(item);
        }
    }

    tampilkan(hasilCari);
}


// ===== Jalankan pencarian setiap kali pengguna mengetik =====
kotakPencarian.addEventListener("input", cari);

// ===== Tampilkan semua istilah saat halaman pertama dibuka =====
tampilkan(daftarIstilah);