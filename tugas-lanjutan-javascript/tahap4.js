const assets = [
  { id: 1, name: "Laptop", category: "Elektronik", price: 7500000, stock: 5, condition: "Baik" },
  { id: 2, name: "Proyektor", category: "Elektronik", price: 4500000, stock: 2, condition: "Rusak" },
  { id: 3, name: "Meja", category: "Furniture", price: 800000, stock: 10, condition: "Baik" },
  { id: 4, name: "Kursi", category: "Furniture", price: 350000, stock: 15, condition: "Baik" },
  { id: 5, name: "Printer", category: "Elektronik", price: 2200000, stock: 3, condition: "Perlu Perbaikan" }
];

function deleteAssetById(id) {
  const index = assets.findIndex((item) => item.id === id);

  if (index === -1) {
    console.log(`Barang dengan ID ${id} tidak ditemukan!`);
    return null;
  }

  const [deletedAsset] = assets.splice(index, 1);
  console.log(`Barang "${deletedAsset.name}" (ID ${deletedAsset.id}) berhasil dihapus.`);
  return deletedAsset;
}

console.log("=== Data Awal ===");
console.log(assets);

console.log("\n=== Hapus ID 2 (Pertama Kali) ===");
deleteAssetById(2);
console.log(assets);

console.log("\n=== Hapus ID 2 (Kedua Kali / Sudah Terhapus) ===");
deleteAssetById(2);

console.log("\n=== Hapus ID 99 (Tidak Ada) ===");
deleteAssetById(99);

console.log("\n=== Data Akhir ===");
console.log(assets);
