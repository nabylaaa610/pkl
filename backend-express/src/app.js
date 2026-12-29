const express = require("express");
const app = express();
const PORT = 3000;
const assetRoutes = require("./routes/asset.routes");

app.use(express.json());

app.use((req, res, next) => {
  const waktu = new Date().toISOString();
  console.log(`[${waktu}] ${req.method} ${req.originalUrl}`);
  next();
});

app.get("/", (req, res) => {
  res.status(200).send("Server REST API Inventaris Sekolah aktif.");
});

app.get("/health", (req, res) => {
  res.status(200).json({
    status: "OK",
    message: "Server berjalan normal",
    timestamp: new Date().toISOString(),
  });
});

app.use("/assets", assetRoutes);

app.use((req, res) => {
  res.status(404).json({ error: "Endpoint tidak ditemukan." });
});

app.listen(PORT, () => {
  console.log(`Server Express berjalan di http://localhost:${PORT}`);
});
