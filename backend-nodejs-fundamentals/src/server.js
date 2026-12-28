const http = require("http");
const fs = require("fs/promises");
const path = require("path");
const { URL } = require("url");

const PORT = 3000;
const assetsPath = path.join(__dirname, "..", "data", "assets.json");
const REQUIRED_FIELDS = ["name", "category", "price", "stock", "condition"];

async function bacaAset() {
  const rawData = await fs.readFile(assetsPath, "utf-8");
  return JSON.parse(rawData);
}

async function simpanAset(data) {
  await fs.writeFile(assetsPath, JSON.stringify(data, null, 2), "utf-8");
}

function kirimJson(res, statusCode, payload) {
  res.writeHead(statusCode, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(payload));
}

function filterAset(assets, category) {
  if (!category) return assets;
  const target = category.trim().toLowerCase();
  return assets.filter((item) => String(item.category).toLowerCase() === target);
}

function cariAsetById(assets, id) {
  return assets.find((item) => item.id === id);
}

function bacaBodyJson(req) {
  return new Promise((resolve, reject) => {
    let raw = "";
    req.on("data", (chunk) => {
      raw += chunk.toString();
    });
    req.on("end", () => {
      if (!raw.trim()) {
        reject(new Error("Request body tidak boleh kosong"));
        return;
      }
      try {
        resolve(JSON.parse(raw));
      } catch {
        reject(new Error("Format JSON pada request body tidak valid"));
      }
    });
    req.on("error", (err) => reject(err));
  });
}

function validasiDataAset(data, isCreate = true) {
  if (isCreate) {
    for (const field of REQUIRED_FIELDS) {
      if (data[field] === undefined || data[field] === null || data[field] === "") {
        return `Field '${field}' wajib diisi`;
      }
    }
  }

  if (data.name !== undefined && (typeof data.name !== "string" || !data.name.trim())) {
    return "Field 'name' harus berupa teks yang tidak kosong";
  }
  if (data.category !== undefined && (typeof data.category !== "string" || !data.category.trim())) {
    return "Field 'category' harus berupa teks yang tidak kosong";
  }
  if (data.condition !== undefined && (typeof data.condition !== "string" || !data.condition.trim())) {
    return "Field 'condition' harus berupa teks yang tidak kosong";
  }
  if (data.price !== undefined && (typeof data.price !== "number" || Number.isNaN(data.price) || data.price < 0)) {
    return "Field 'price' harus berupa angka >= 0";
  }
  if (data.stock !== undefined && (typeof data.stock !== "number" || !Number.isInteger(data.stock) || data.stock < 0)) {
    return "Field 'stock' harus berupa bilangan bulat >= 0";
  }
  if (data.id !== undefined && (!Number.isInteger(data.id) || data.id <= 0)) {
    return "Field 'id' harus berupa bilangan bulat positif";
  }

  return null;
}

const server = http.createServer(async (req, res) => {
  const { method } = req;
  const parsedUrl = new URL(req.url, `http://localhost:${PORT}`);
  const pathname = parsedUrl.pathname;

  try {
    if (method === "GET" && pathname === "/") {
      return kirimJson(res, 200, {
        message: "Mini Asset Management API berjalan",
        endpoints: [
          "GET /",
          "GET /assets",
          "GET /assets?category=Elektronik",
          "GET /assets/:id",
          "POST /assets",
          "PATCH /assets/:id",
          "DELETE /assets/:id",
        ],
      });
    }

    if (method === "GET" && pathname === "/assets") {
      const assets = await bacaAset();
      const category = parsedUrl.searchParams.get("category");
      const hasil = filterAset(assets, category);

      return kirimJson(res, 200, {
        total: hasil.length,
        data: hasil,
      });
    }

    if (method === "POST" && pathname === "/assets") {
      const body = await bacaBodyJson(req);
      const errorMsg = validasiDataAset(body, true);
      if (errorMsg) {
        return kirimJson(res, 400, { error: errorMsg });
      }

      const assets = await bacaAset();
      if (body.id !== undefined && assets.some((item) => item.id === body.id)) {
        return kirimJson(res, 400, { error: `Aset dengan id ${body.id} sudah ada` });
      }

      const newId =
        body.id !== undefined
          ? body.id
          : assets.length > 0
          ? Math.max(...assets.map((item) => item.id)) + 1
          : 1;

      const asetBaru = {
        id: newId,
        name: body.name.trim(),
        category: body.category.trim(),
        price: body.price,
        stock: body.stock,
        condition: body.condition.trim(),
      };

      assets.push(asetBaru);
      await simpanAset(assets);

      return kirimJson(res, 201, {
        message: "Aset berhasil ditambahkan",
        data: asetBaru,
      });
    }

    if (pathname.startsWith("/assets/")) {
      const idPart = pathname.replace("/assets/", "");
      const id = Number(idPart);

      if (!Number.isInteger(id) || id <= 0) {
        return kirimJson(res, 400, { error: "ID aset harus berupa angka bulat positif" });
      }

      const assets = await bacaAset();
      const index = assets.findIndex((item) => item.id === id);

      if (index === -1) {
        return kirimJson(res, 404, { error: `Aset dengan id ${id} tidak ditemukan` });
      }

      if (method === "GET") {
        return kirimJson(res, 200, { data: cariAsetById(assets, id) });
      }

      if (method === "PATCH") {
        const body = await bacaBodyJson(req);
        if (body.id !== undefined && body.id !== id) {
          return kirimJson(res, 400, { error: "ID aset tidak boleh diubah" });
        }

        const errorMsg = validasiDataAset(body, false);
        if (errorMsg) {
          return kirimJson(res, 400, { error: errorMsg });
        }

        const asetTerbaru = {
          ...assets[index],
          ...body,
          id: assets[index].id,
        };

        assets[index] = asetTerbaru;
        await simpanAset(assets);

        return kirimJson(res, 200, {
          message: "Aset berhasil diperbarui",
          data: asetTerbaru,
        });
      }

      if (method === "DELETE") {
        const [dihapus] = assets.splice(index, 1);
        await simpanAset(assets);

        return kirimJson(res, 200, {
          message: "Aset berhasil dihapus",
          data: dihapus,
        });
      }
    }

    return kirimJson(res, 404, { error: "Endpoint tidak ditemukan" });
  } catch (error) {
    if (
      error.message.includes("JSON") ||
      error.message.includes("Request body")
    ) {
      return kirimJson(res, 400, { error: error.message });
    }
    return kirimJson(res, 500, { error: "Gagal memproses permintaan data aset" });
  }
});

server.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});
