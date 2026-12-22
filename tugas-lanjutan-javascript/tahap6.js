const assets = [
  { id: 1, name: "Laptop", category: "Elektronik", price: 7500000, stock: 5, condition: "Baik" },
  { id: 2, name: "Proyektor", category: "Elektronik", price: 4500000, stock: 2, condition: "Rusak" },
  { id: 3, name: "Meja", category: "Furniture", price: 800000, stock: 10, condition: "Baik" },
  { id: 4, name: "Kursi", category: "Furniture", price: 350000, stock: 15, condition: "Baik" },
  { id: 5, name: "Printer", category: "Elektronik", price: 2200000, stock: 3, condition: "Perlu Perbaikan" }
];

console.log("=== 1. Seluruh Nama Barang (forEach) ===");
assets.forEach((item, index) => {
  console.log(`${index + 1}. ${item.name}`);
});

const assetNames = assets.map((item) => item.name);
console.log("\n=== 2. Array Nama Barang (map) ===");
console.log(assetNames);

const stockValuesPerItem = assets.map((item) => ({
  name: item.name,
  totalStockValue: item.price * item.stock
}));
console.log("\n=== 3. Nama Barang dan Total Nilai Stok Tiap Barang ===");
console.log(stockValuesPerItem);

const totalStock = assets.reduce((total, item) => total + item.stock, 0);
console.log("\n=== 4. Total Seluruh Stok ===");
console.log(totalStock);

const totalInventoryValue = assets.reduce((total, item) => total + item.price * item.stock, 0);
console.log("\n=== 5. Total Nilai Seluruh Inventaris ===");
console.log(totalInventoryValue);

const countByCategory = assets.reduce((acc, item) => {
  acc[item.category] = (acc[item.category] || 0) + 1;
  return acc;
}, {});
console.log("\n=== 6. Jumlah Jenis Barang per Kategori ===");
console.log(countByCategory);

console.log("\n=== 7. Ringkasan Pengolahan Data ===");
console.log({
  daftarNama: assetNames,
  totalStok: totalStock,
  totalNilaiInventaris: totalInventoryValue,
  jumlahPerKategori: countByCategory
});
