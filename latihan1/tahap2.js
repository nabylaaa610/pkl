// TAHAP 2: CONDITIONAL DAN LOOPING

// Data barang
const barang = [
    {
        nama: "Laptop",
        harga: 5000000,
        kondisi: "Baik"
    },
    {
        nama: "Printer",
        harga: 1500000,
        kondisi: "Rusak"
    },
    {
        nama: "Meja",
        harga: 750000,
        kondisi: "Baik"
    },
    {
        nama: "Kursi",
        harga: 300000,
        kondisi: "Rusak"
    }
];

// 1. IF ELSE: Menentukan status barang
console.log("=== STATUS BARANG ===");

for (let i = 0; i < barang.length; i++) {
    if (barang[i].kondisi === "Baik") {
        console.log(barang[i].nama + " : Barang Layak Digunakan");
    } else {
        console.log(barang[i].nama + " : Barang Perlu Diperbaiki");
    }
}

// 2. IF ELSE: Kategori harga
console.log("\n=== KATEGORI HARGA ===");

for (let i = 0; i < barang.length; i++) {
    if (barang[i].harga < 500000) {
        console.log(barang[i].nama + " : Murah");
    } else if (barang[i].harga <= 2000000) {
        console.log(barang[i].nama + " : Sedang");
    } else {
        console.log(barang[i].nama + " : Mahal");
    }
}

// 3. FOR: Menampilkan daftar barang
console.log("\n=== DAFTAR BARANG ===");

for (let i = 0; i < barang.length; i++) {
    console.log((i + 1) + ". " + barang[i].nama);
}

// 4. SWITCH: Menu sederhana
console.log("\n=== MENU INVENTARIS ===");

let pilihan = 1;

switch (pilihan) {
    case 1:
        console.log("Menu: Menampilkan Barang");
        break;
    case 2:
        console.log("Menu: Menambahkan Barang");
        break;
    case 3:
        console.log("Menu: Menghapus Barang");
        break;
    default:
        console.log("Pilihan Tidak Tersedia");
}

// 5. WHILE: Menghitung jumlah barang
console.log("\n=== JUMLAH BARANG ===");

let nomor = 0;

while (nomor < barang.length) {
    nomor++;
}

console.log("Jumlah barang: " + nomor);