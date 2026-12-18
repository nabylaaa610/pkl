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
        nama: "Tas Sekolah",
        kategori: "Perlengkapan",
        harga: 75000,
        stok: 8,
        kondisi: "Baik"
    }
];

// 1. Function menampilkan seluruh barang
function tampilkanBarang() {
    console.log("=== DAFTAR INVENTARIS ===");

    daftarBarang.forEach(function(barang) {
        console.log("--------------------");
        console.log("ID       : " + barang.id);
        console.log("Nama     : " + barang.nama);
        console.log("Kategori : " + barang.kategori);
        console.log("Harga    : Rp" + barang.harga);
        console.log("Stok     : " + barang.stok);
        console.log("Kondisi  : " + barang.kondisi);
    });
}

// 2. Function menambahkan barang
function tambahBarang(id, nama, kategori, harga, stok, kondisi) {
    let barangBaru = {
        id: id,
        nama: nama,
        kategori: kategori,
        harga: harga,
        stok: stok,
        kondisi: kondisi
    };

    daftarBarang.push(barangBaru);

    return "Barang berhasil ditambahkan!";
}

// 3. Function mencari barang berdasarkan ID
function cariBarang(id) {
    let hasil = daftarBarang.find(function(barang) {
        return barang.id === id;
    });

    return hasil;
}

// 4. Function mengubah data barang
function ubahBarang(id, namaBaru, stokBaru) {
    let barang = cariBarang(id);

    if (barang) {
        barang.nama = namaBaru;
        barang.stok = stokBaru;

        return "Data barang berhasil diubah!";
    } else {
        return "Barang tidak ditemukan!";
    }
}

// 5. Function menghapus barang berdasarkan ID
function hapusBarang(id) {
    let index = daftarBarang.findIndex(function(barang) {
        return barang.id === id;
    });

    if (index !== -1) {
        daftarBarang.splice(index, 1);
        return "Barang berhasil dihapus!";
    } else {
        return "Barang tidak ditemukan!";
    }
}

// 6. Menjalankan function

console.log(tambahBarang(
    "BRG004",
    "Penggaris",
    "Alat Tulis",
    4000,
    15,
    "Baik"
));

console.log("\n=== MENCARI BARANG ===");

let hasilCari = cariBarang("BRG002");

if (hasilCari) {
    console.log("Barang ditemukan: " + hasilCari.nama);
} else {
    console.log("Barang tidak ditemukan!");
}

console.log("\n=== MENGUBAH BARANG ===");

console.log(ubahBarang("BRG001", "Buku Tulis Baru", 50));

console.log("\n=== MENGHAPUS BARANG ===");

console.log(hapusBarang("BRG003"));

// Menampilkan data terbaru
tampilkanBarang();