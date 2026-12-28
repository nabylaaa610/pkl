const fs = require("fs/promises");
const path = require("path");

const assetsPath = path.join(__dirname, "..", "data", "assets.json");

async function bacaAset() {
  const rawData = await fs.readFile(assetsPath, "utf-8");
  return JSON.parse(rawData);
}

async function simpanAset(data) {
  const formattedJson = JSON.stringify(data, null, 2);
  await fs.writeFile(assetsPath, formattedJson, "utf-8");
}

async function jalankanLatihanFile() {
  try {
    
    const daftarAset = await bacaAset();
    console.log("Jumlah aset awal:", daftarAset.length);
    console.log("Daftar aset awal:", daftarAset);

    const asetBaru = {
      id: 4,
      name: "Kursi Kantor",
      category: "Furniture",
      price: 1200000,
      stock: 6,
      condition: "Baik",
    };

    const sudahAda = daftarAset.some((item) => item.id === asetBaru.id);
    if (!sudahAda) {
      daftarAset.push(asetBaru);
      await simpanAset(daftarAset);
      console.log("Aset baru ditambahkan:", asetBaru.name);
    }

    const dataTerbaru = await bacaAset();
    console.log("Jumlah aset setelah update:", dataTerbaru.length);
  } catch (error) {
    console.error("Terjadi kesalahan saat mengelola file:", error.message);
  }
}

jalankanLatihanFile();
