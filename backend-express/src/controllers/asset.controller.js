const assets = require("../data/assets");

const ALLOWED_CONDITIONS = ["Baik", "Rusak", "Perlu Perbaikan"];

function parseId(rawId) {
  const id = Number(rawId);
  return Number.isInteger(id) ? id : null;
}

function getAllAssets(req, res) {
  const { category, condition } = req.query;
  let hasil = assets;

  if (category !== undefined) {
    hasil = hasil.filter(
      (item) => item.category.toLowerCase() === String(category).toLowerCase()
    );
  }

  if (condition !== undefined) {
    hasil = hasil.filter(
      (item) => item.condition.toLowerCase() === String(condition).toLowerCase()
    );
  }

  res.status(200).json(hasil);
}

function getAssetById(req, res) {
  const id = parseId(req.params.id);
  if (id === null) {
    return res.status(400).json({ error: "Parameter id harus berupa angka bulat." });
  }

  const asset = assets.find((item) => item.id === id);
  if (!asset) {
    return res.status(404).json({ error: `Aset dengan id ${id} tidak ditemukan.` });
  }

  res.status(200).json(asset);
}

function createAsset(req, res) {
  const { name, category, price, stock, condition } = req.body;

  if (!name || typeof name !== "string" || name.trim() === "") {
    return res.status(400).json({ error: "Field 'name' wajib diisi berupa teks." });
  }

  if (!category || typeof category !== "string" || category.trim() === "") {
    return res.status(400).json({ error: "Field 'category' wajib diisi berupa teks." });
  }

  const parsedPrice = Number(price);
  if (price === undefined || Number.isNaN(parsedPrice) || parsedPrice < 0) {
    return res.status(400).json({ error: "Field 'price' wajib diisi berupa angka >= 0." });
  }

  const parsedStock = Number(stock);
  if (stock === undefined || !Number.isInteger(parsedStock) || parsedStock < 0) {
    return res.status(400).json({ error: "Field 'stock' wajib diisi berupa bilangan bulat >= 0." });
  }

  if (!condition || !ALLOWED_CONDITIONS.includes(condition)) {
    return res.status(400).json({
      error: `Field 'condition' wajib salah satu dari: ${ALLOWED_CONDITIONS.join(", ")}.`,
    });
  }

  const nextId = assets.length > 0 ? Math.max(...assets.map((item) => item.id)) + 1 : 1;
  const newAsset = {
    id: nextId,
    name: name.trim(),
    category: category.trim(),
    price: parsedPrice,
    stock: parsedStock,
    condition,
  };

  assets.push(newAsset);
  res.status(201).json(newAsset);
}

function updateAsset(req, res) {
  const id = parseId(req.params.id);
  if (id === null) {
    return res.status(400).json({ error: "Parameter id harus berupa angka bulat." });
  }

  const asset = assets.find((item) => item.id === id);
  if (!asset) {
    return res.status(404).json({ error: `Aset dengan id ${id} tidak ditemukan.` });
  }

  const { name, category, price, stock, condition } = req.body;

  if (name !== undefined) {
    if (typeof name !== "string" || name.trim() === "") {
      return res.status(400).json({ error: "Field 'name' harus berupa teks tidak kosong." });
    }
    asset.name = name.trim();
  }

  if (category !== undefined) {
    if (typeof category !== "string" || category.trim() === "") {
      return res.status(400).json({ error: "Field 'category' harus berupa teks tidak kosong." });
    }
    asset.category = category.trim();
  }

  if (price !== undefined) {
    const parsedPrice = Number(price);
    if (Number.isNaN(parsedPrice) || parsedPrice < 0) {
      return res.status(400).json({ error: "Field 'price' harus berupa angka >= 0." });
    }
    asset.price = parsedPrice;
  }

  if (stock !== undefined) {
    const parsedStock = Number(stock);
    if (!Number.isInteger(parsedStock) || parsedStock < 0) {
      return res.status(400).json({ error: "Field 'stock' harus berupa bilangan bulat >= 0." });
    }
    asset.stock = parsedStock;
  }

  if (condition !== undefined) {
    if (!ALLOWED_CONDITIONS.includes(condition)) {
      return res.status(400).json({
        error: `Field 'condition' harus salah satu dari: ${ALLOWED_CONDITIONS.join(", ")}.`,
      });
    }
    asset.condition = condition;
  }

  res.status(200).json(asset);
}

function deleteAsset(req, res) {
  const id = parseId(req.params.id);
  if (id === null) {
    return res.status(400).json({ error: "Parameter id harus berupa angka bulat." });
  }

  const index = assets.findIndex((item) => item.id === id);
  if (index === -1) {
    return res.status(404).json({ error: `Aset dengan id ${id} tidak ditemukan.` });
  }

  const deletedAsset = assets.splice(index, 1)[0];
  res.status(200).json({
    message: `Aset dengan id ${id} berhasil dihapus.`,
    deleted: deletedAsset,
  });
}

module.exports = {
  getAllAssets,
  getAssetById,
  createAsset,
  updateAsset,
  deleteAsset,
};
