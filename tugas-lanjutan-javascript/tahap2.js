function tambahBarang(barangBaru) {

    const cekID = assets.some(item => item.id === barangBaru.id);

    if (cekID) {
        console.log("ID sudah digunakan! Barang gagal ditambahkan.");
        return;
    }

    assets.push(barangBaru);

    console.log("Barang berhasil ditambahkan!");
}

console.log("\n===== TAHAP 2 - MENAMBAHKAN DATA =====");

tambahBarang({
    id: 6,
    name: "Komputer",
    category: "Elektronik",
    price: 6000000,
    stock: 4,
    condition: "Baik"
});

tambahBarang({
    id: 7,
    name: "Lemari",
    category: "Furniture",
    price: 1500000,
    stock: 6,
    condition: "Baik"
});

tambahBarang({
    id: 8,
    name: "Scanner",
    category: "Elektronik",
    price: 1800000,
    stock: 2,
    condition: "Baik"
});

tambahBarang({
    id: 6,
    name: "Monitor",
    category: "Elektronik",
    price: 2000000,
    stock: 3,
    condition: "Baik"
});

console.log("\n===== DATA SETELAH PENAMBAHAN =====");
console.log(assets);
console.log("Jumlah seluruh barang:", assets.length);
