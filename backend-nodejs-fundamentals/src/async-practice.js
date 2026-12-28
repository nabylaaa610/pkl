function prosesSatu() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Proses 1 selesai (1 detik)");
    }, 1000);
  });
}

function prosesDua(harusSukses = true) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (harusSukses) {
        resolve("Proses 2 selesai (1.5 detik)");
      } else {
        reject(new Error("Proses 2 gagal dijalankan"));
      }
    }, 1500);
  });
}

function ambilDataInventaris() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        { id: 1, name: "Laptop", stock: 5 },
        { id: 2, name: "Proyektor", stock: 2 },
        { id: 3, name: "Meja", stock: 10 },
      ]);
    }, 2000);
  });
}

prosesSatu()
  .then((hasil1) => {
    console.log("[.then] ->", hasil1);
    return prosesDua(true);
  })
  .then((hasil2) => {
    console.log("[.then] ->", hasil2);
  })
  .catch((err) => {
    console.error("[.catch] ->", err.message);
  });

async function jalankanLatihanAsync() {
  console.log("--- Mulai fungsi async ---");

  const promiseTanpaAwait = prosesSatu();
  console.log("Dipanggil TANPA await (langsung jalan):", promiseTanpaAwait);

  try {
    const hasilDenganAwait = await prosesSatu();
    console.log("Dipanggil DENGAN await (menunggu selesai):", hasilDenganAwait);

    console.log("Mengambil data inventaris (tunggu 2 detik)...");
    const inventaris = await ambilDataInventaris();
    console.log("Data inventaris diterima:", inventaris);

    const hasilProsesDua = await prosesDua(true);
    console.log("Hasil proses 2:", hasilProsesDua);
  } catch (error) {
    console.error("Tertangkap di try/catch:", error.message);
  }
}

jalankanLatihanAsync();
