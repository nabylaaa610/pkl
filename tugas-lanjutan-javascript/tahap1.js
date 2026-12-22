
const assets = [
    {
        id: 1,
        name: "Laptop",
        category: "Elektronik",
        price: 7500000,
        stock: 5,
        condition: "Baik"
    },
    {
        id: 2,
        name: "Proyektor",
        category: "Elektronik",
        price: 4500000,
        stock: 2,
        condition: "Rusak"
    },
    {
        id: 3,
        name: "Meja",
        category: "Furniture",
        price: 800000,
        stock: 10,
        condition: "Baik"
    },
    {
        id: 4,
        name: "Kursi",
        category: "Furniture",
        price: 350000,
        stock: 15,
        condition: "Baik"
    },
    {
        id: 5,
        name: "Printer",
        category: "Elektronik",
        price: 2200000,
        stock: 3,
        condition: "Perlu Perbaikan"
    }
];

// ========================================
// TAHAP 1 - MEMAHAMI ARRAY OF OBJECTS
// ========================================

console.log("===== 1. SELURUH DATA INVENTARIS =====");
console.log(assets);

console.log("\n===== 2. NAMA BARANG PERTAMA =====");
console.log(assets[0].name);

console.log("\n===== 3. HARGA BARANG KEDUA =====");
console.log(assets[1].price);

console.log("\n===== 4. KONDISI BARANG KETIGA =====");
console.log(assets[2].condition);

console.log("\n===== 5. SELURUH NAMA BARANG =====");
assets.forEach((item) => {
    console.log(item.name);
});

console.log("\n===== 6. NAMA, KATEGORI, DAN STOK =====");
assets.forEach((item) => {
    console.log(
        "Nama:", item.name,
        "| Kategori:", item.category,
        "| Stok:", item.stock
    );
});

console.log("\n===== 7. JUMLAH DATA INVENTARIS =====");
console.log("Jumlah barang:", assets.length);
