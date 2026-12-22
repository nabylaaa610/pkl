
const assets = [
    { id: 1, name: "Laptop", category: "Elektronik", price: 7500000, stock: 5, condition: "Baik" },
    { id: 2, name: "Proyektor", category: "Elektronik", price: 4500000, stock: 2, condition: "Rusak" },
    { id: 3, name: "Meja", category: "Furniture", price: 800000, stock: 10, condition: "Baik" },
    { id: 4, name: "Kursi", category: "Furniture", price: 350000, stock: 15, condition: "Baik" },
    { id: 5, name: "Printer", category: "Elektronik", price: 2200000, stock: 3, condition: "Perlu Perbaikan" },

    { id: 6, name: "Komputer", category: "Elektronik", price: 6000000, stock: 4, condition: "Baik" },
    { id: 7, name: "Lemari", category: "Furniture", price: 1500000, stock: 6, condition: "Baik" },
    { id: 8, name: "Scanner", category: "Elektronik", price: 1800000, stock: 2, condition: "Baik" }
];

function ubahBarang(id, dataBaru) {
    const barang = assets.find(item => item.id === id);

    if (barang === undefined) {
        console.log("Barang dengan ID", id, "tidak ditemukan!");
        return;
    }

    console.log("\nData sebelum diubah:");
    console.log({ ...barang });

    barang.name = dataBaru.name;
    barang.price = dataBaru.price;
    barang.stock = dataBaru.stock;
    barang.condition = dataBaru.condition;

    console.log("\nData sesudah diubah:");
    console.log(barang);

    console.log("\nBarang berhasil diperbarui!");
}

console.log("===== TAHAP 3 - MENGUBAH DATA =====");

ubahBarang(1, {
    name: "Laptop Lenovo",
    price: 7800000,
    stock: 8,
    condition: "Baik"
});

console.log("\n===== PENGUJIAN ID TIDAK DITEMUKAN =====");
ubahBarang(99, {
    name: "Tablet",
    price: 3000000,
    stock: 5,
    condition: "Baik"
});
