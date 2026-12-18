// TAHAP 1: VARIABEL DAN TIPE DATA

// Data barang 1
const barang1 = {
    nama: "Laptop",
    kode: "BRG001",
    kategori: "Elektronik",
    harga: 5000000,
    kondisi: "Baik"
};

// Data barang 2
const barang2 = {
    nama: "Printer",
    kode: "BRG002",
    kategori: "Elektronik",
    harga: 1500000,
    kondisi: "Baik"
};

// Data barang 3
const barang3 = {
    nama: "Meja",
    kode: "BRG003",
    kategori: "Furniture",
    harga: 750000,
    kondisi: "Rusak"
};

// Menampilkan data barang
console.log("=== DATA INVENTARIS BARANG ===");

console.log(`Nama: ${barang1.nama}`);
console.log(`Kode: ${barang1.kode}`);
console.log(`Kategori: ${barang1.kategori}`);
console.log(`Harga: Rp${barang1.harga}`);
console.log(`Kondisi: ${barang1.kondisi}`);

console.log("----------------------");

console.log(`Nama: ${barang2.nama}`);
console.log(`Kode: ${barang2.kode}`);
console.log(`Kategori: ${barang2.kategori}`);
console.log(`Harga: Rp${barang2.harga}`);
console.log(`Kondisi: ${barang2.kondisi}`);

console.log("----------------------");

console.log(`Nama: ${barang3.nama}`);
console.log(`Kode: ${barang3.kode}`);
console.log(`Kategori: ${barang3.kategori}`);
console.log(`Harga: Rp${barang3.harga}`);
console.log(`Kondisi: ${barang3.kondisi}`);

// Menghitung total harga
const totalHarga = barang1.harga + barang2.harga + barang3.harga;

console.log("----------------------");
console.log(`Total Harga: Rp${totalHarga}`);