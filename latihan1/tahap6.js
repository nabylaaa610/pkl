let daftarBarang = [
    {
        id: "BRG001",
        nama: "Buku Tulis",
        kategori: "Alat Tulis",
        harga: 5000,
        stok: 20,
        kondisi: "Baik"
    },
    {
        id: "BRG002",
        nama: "Pulpen",
        kategori: "Alat Tulis",
        harga: 3000,
        stok: 30,
        kondisi: "Baik"
    },
    {
        id: "BRG003",
        nama: "Pensil",
        kategori: "Alat Tulis",
        harga: 2000,
        stok: 0,
        kondisi: "Rusak"
    },
    {
        id: "BRG004",
        nama: "Penghapus",
        kategori: "Alat Tulis",
        harga: 1500,
        stok: 15,
        kondisi: "Baik"
    },
    {
        id: "BRG005",
        nama: "Penggaris",
        kategori: "Alat Tulis",
        harga: 4000,
        stok: 10,
        kondisi: "Rusak"
    }
];

// 1. forEach(): Menampilkan seluruh barang
console.log("=== DAFTAR BARANG ===");

daftarBarang.forEach(function(barang) {
    console.log("----------------------");
    console.log("ID       : " + barang.id);
    console.log("Nama     : " + barang.nama);
    console.log("Kategori : " + barang.kategori);
    console.log("Harga    : Rp" + barang.harga);
    console.log("Stok     : " + barang.stok);
    console.log("Kondisi  : " + barang.kondisi);
});

// 2. map(): Membuat array baru berisi nama barang
console.log("\n=== NAMA BARANG ===");

let namaBarang = daftarBarang.map((barang) => barang.nama);

console.log(namaBarang);

// 3. filter(): Mendapatkan barang dengan kondisi rusak
console.log("\n=== BARANG KONDISI RUSAK ===");

let barangRusak = daftarBarang.filter(function(barang) {
    return barang.kondisi === "Rusak";
});

console.log(barangRusak);

// 4. find(): Mencari barang berdasarkan ID
console.log("\n=== MENCARI BARANG ===");

let hasilCari = daftarBarang.find((barang) => barang.id === "BRG002");

if (hasilCari) {
    console.log("Barang ditemukan: " + hasilCari.nama);
} else {
    console.log("Barang tidak ditemukan!");
}

// 5. some(): Memeriksa apakah ada stok 0
console.log("\n=== CEK STOK KOSONG ===");

let stokKosong = daftarBarang.some((barang) => barang.stok === 0);

if (stokKosong) {
    console.log("Ada barang dengan stok kosong!");
} else {
    console.log("Semua barang memiliki stok.");
}

// 6. reduce(): Menghitung total nilai inventaris
console.log("\n=== TOTAL NILAI INVENTARIS ===");

let totalNilai = daftarBarang.reduce((total, barang) => {
    return total + (barang.harga * barang.stok);
}, 0);

console.log("Total nilai inventaris: Rp" + totalNilai);

// 7. Callback menggunakan function biasa dan arrow function
console.log("\n=== CONTOH CALLBACK ===");

// Callback menggunakan function biasa
function tampilkanNama(callback) {
    callback("Buku Tulis");
}

tampilkanNama(function(nama) {
    console.log("Nama barang: " + nama);
});

// Callback menggunakan arrow function
tampilkanNama((nama) => {
    console.log("Barang dipilih: " + nama);
});