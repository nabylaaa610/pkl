let barang = [
    "Buku Tulis",
    "Pulpen",
    "Pensil",
    "Penghapus",
    "Penggaris",
    "Tas Sekolah",
    "Stapler",
    "Kertas HVS",
    "Spidol",
    "Lem Kertas"
];

console.log("=== DAFTAR BARANG ===");

for (let i = 0; i < barang.length; i++){
    console.log((i + 1)+ "." + barang[i]);
}

console.log("\n=== MENAMBAHKAN BARANG ===");

barang.push("Gunting");

console.log("Barang berhasil ditambahkan:Gunting"); 

console.log("\nDaftar barang terbaru:"); 

for (let i = 0; i < barang.length; i++){
    console.log((i + 1) + "." + barang[i]);
}

console.log("\n=== MENGHAPUS BARANG ===");

let indexHapus = 2;

console.log("Barang yang dihapus: " + barang[indexHapus]);

barang.splice(indexHapus, 1);

console.log("\n=== MENCARI BARANG ===");

let cariBarang = "Pulpen"; 

let hasilCari = barang.find(function(item) {
    return item.toLowerCase() === cariBarang.toLowerCase();
});

if (hasilCari) {
    console.log("Barang ditemukan: " + hasilCari);
} else {
    console.log("Barang tidak ditemukan");
}

console.log("\n=== JUMLAH BARANG ===");

console.log("Total barang: " + barang.length);