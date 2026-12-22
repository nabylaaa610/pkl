const assets = [
  { id: 1, name: "Laptop", category: "Elektronik", price: 7500000, stock: 5, condition: "Baik" },
  { id: 2, name: "Proyektor", category: "Elektronik", price: 4500000, stock: 2, condition: "Rusak" },
  { id: 3, name: "Meja", category: "Furniture", price: 800000, stock: 10, condition: "Baik" },
  { id: 4, name: "Kursi", category: "Furniture", price: 350000, stock: 15, condition: "Baik" },
  { id: 5, name: "Printer", category: "Elektronik", price: 2200000, stock: 3, condition: "Perlu Perbaikan" }
];

function findAssetById(id) {
  const asset = assets.find((item) => item.id === id);
  if (!asset) {
    console.log(`Barang dengan ID ${id} tidak ditemukan.`);
    return undefined;
  }
  return asset;
}

console.log("=== 1. Cari Barang berdasarkan ID (find) ===");
console.log("ID 3:", findAssetById(3));
console.log("ID 99:", findAssetById(99));

const elektronikAssets = assets.filter((item) => item.category === "Elektronik");
console.log("\n=== 2. Barang Kategori Elektronik ===");
console.log(elektronikAssets);

const rusakAssets = assets.filter((item) => item.condition === "Rusak");
console.log("\n=== 3. Barang dengan Kondisi Rusak ===");
console.log(rusakAssets);

const lowStockAssets = assets.filter((item) => item.stock < 5);
console.log("\n=== 4. Barang dengan Stok < 5 ===");
console.log(lowStockAssets);

const hasZeroStock = assets.some((item) => item.stock === 0);
console.log("\n=== 5. Apakah Ada Barang Stok 0? (some) ===");
console.log(hasZeroStock);

const allPriceAboveZero = assets.every((item) => item.price > 0);
console.log("\n=== 6. Apakah Semua Barang Harga > 0? (every) ===");
console.log(allPriceAboveZero);
