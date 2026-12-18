const barang1 = {
    id: "BRG001",
    name: "Buku Tulis",
    category: "Alat Tulis",
    price: 5000,
    stock: 20,
    condition: "Baik"
};

let daftarBarang = [
    barang1,
    {
        id: "BRG002",
        name: "Pulpen",
        category: "Alat Tulis",
        price: 3000,
        stock: 30,
        condition: "Baik"
    },
    {
        id: "BRG003",
        name: "Pensil",
        category: "Alat Tulis",
        price: 2000,
        stock: 25,
        condition: "Baik"
    },
    {
        id: "BRG004",
        name: "Penghapus",
        category: "Alat Tulis",
        price: 1500,
        stock: 15,
        condition: "Baik"
    },
    {
        id: "BRG005",
        name: "Penggaris",
        category: "Alat Tulis",
        price: 4000,
        stock: 10,
        condition: "Baik"
    },
    {
        id: "BRG006",
        name: "Tas Sekolah",
        category: "Perlengkapan",
        price: 75000,
        stock: 8,
        condition: "Baik"
    },
    {
        id: "BRG007",
        name: "Stapler",
        category: "Peralatan Kantor",
        price: 12000,
        stock: 5,
        condition: "Rusak"
    },
    {
        id: "BRG008",
        name: "Kertas HVS",
        category: "Perlengkapan",
        price: 45000,
        stock: 12,
        condition: "Baik"
    },
    {
        id: "BRG009",
        name: "Spidol",
        category: "Alat Tulis",
        price: 6000,
        stock: 18,
        condition: "Baik"
    },
    {
        id: "BRG010",
        name: "Lem Kertas",
        category: "Alat Tulis",
        price: 5000,
        stock: 7,
        condition: "Rusak"
    }
];

// 4. Menampilkan seluruh data barang
console.log("=== DATA INVENTARIS BARANG ===");

for (let i = 0; i < daftarBarang.length; i++) {
    console.log("----------------------");
    console.log("ID       : " + daftarBarang[i].id);
    console.log("Nama     : " + daftarBarang[i].name);
    console.log("Kategori : " + daftarBarang[i].category);
    console.log("Harga    : Rp" + daftarBarang[i].price);
    console.log("Stok     : " + daftarBarang[i].stock);
    console.log("Kondisi  : " + daftarBarang[i].condition);
}

// 5. Mengubah stock salah satu barang
console.log("\n=== MENGUBAH STOK BARANG ===");

daftarBarang[0].stock = 50;

console.log("Stok Buku Tulis sekarang: " + daftarBarang[0].stock);

// 6. Menambahkan property baru
console.log("\n=== MENAMBAHKAN PROPERTY BARU ===");

daftarBarang[0].lokasi = "Gudang A";

console.log("Lokasi Buku Tulis: " + daftarBarang[0].lokasi);