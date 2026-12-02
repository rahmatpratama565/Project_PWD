
/* ================================= */
/* PERTEMUAN 9: JAVASCRIPT DASAR */
/* ================================= */

// 1. VARIABEL
const nama = "Rahmat Pratama";
const jurusan = "Sistem Informasi";
let umur = 21;

// 2. TIPE DATA
const mahasiswa = true; // Boolean
const kampus = "STMIK Adhi Guna"; // String
const tahunMasuk = 2023; // Number

// 3. OPERATOR
let tahunSekarang = 2026;
let perkiraanSemester = (tahunSekarang - tahunMasuk) * 2;

// 4. MENAMPILKAN OUTPUT
console.log("Nama:", nama);
console.log("Jurusan:", jurusan);
console.log("Umur:", umur);
console.log("Kampus:", kampus);
console.log("Mahasiswa aktif:", mahasiswa);
console.log("Perkiraan semester:", perkiraanSemester);


/* ================================= */
/* PERTEMUAN 10: JAVASCRIPT LOGIC */
/* ================================= */

// 1. CONDITIONAL: IF, ELSE IF, ELSE
let nilai = 69;

if (nilai >= 90) {
    console.log("Predikat A");
} else if (nilai >= 80) {
    console.log("Predikat B");
} else if (nilai >= 70) {
    console.log("Predikat C");
} else {
    console.log("Perlu belajar lebih giat");
}

// 2. LOOP: FOR
for (let i = 1; i <= 5; i++) {
    console.log("Latihan ke-" + i);
}

// 3. LOOP: WHILE
let hitung = 1;

while (hitung <= 3) {
    console.log("Perulangan ke-" + hitung);
    hitung++;
}

// 4. FUNCTION
function sapa(nama) {
    return "Halo, " + nama + "!";
}

// Memanggil function
console.log(sapa("Rahmat"));


// ==================================
// PERTEMUAN 11: DOM DAN EVENT
// ==================================

// Ambil elemen dari HTML
const tombolInteraktif = document.querySelector("#tombolInteraktif");
const pesanInteraktif = document.querySelector("#pesanInteraktif");
const tombolWarna = document.querySelector("#tombolWarna");

// Tombol 1: Mengubah pesan
if (tombolInteraktif && pesanInteraktif) {
    tombolInteraktif.addEventListener("click", function () {
        pesanInteraktif.textContent =
            "Halo! Pesan ini berhasil diubah menggunakan JavaScript DOM.";
    });
}

// Tombol 2: Mengubah warna teks
if (tombolWarna && pesanInteraktif) {
    tombolWarna.addEventListener("click", function () {
        pesanInteraktif.style.color = "#1565c0";
    });
}




