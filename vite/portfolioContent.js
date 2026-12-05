import { Buffer } from "node:buffer";
import { createHash, randomUUID } from "node:crypto";
import { existsSync, readFileSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const imageTypes = {
  "image/avif": "avif",
  "image/gif": "gif",
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
};
const maxRequestSize = 40 * 1024 * 1024;
const imagePath = /^\/portfolio-content\/images\/[a-f0-9]{64}\.(avif|gif|jpg|png|webp)$/;
const writableFields = {
  projects: ["title", "description", "link", "github_url", "images", "tech_stack", "status"],
  certificates: ["title", "organization", "issue_date", "image_url"],
};

function isLocalRequest(req) {
  const host = req.headers.host || "";
  return /^(localhost|127\.0\.0\.1|\[::1\])(?::\d+)?$/.test(host)
    && ["127.0.0.1", "::1", "::ffff:127.0.0.1"].includes(req.socket.remoteAddress)
    && req.headers.origin === `http${req.socket.encrypted ? "s" : ""}://${host}`
    && req.headers["x-portfolio-edit"] === "1";
}

function readMutation(req) {
  // Browser FormData includes Content-Length. Reject unbounded bodies before reading.
  const size = Number(req.headers["content-length"]);
  if (!Number.isSafeInteger(size) || size < 1 || size > maxRequestSize) {
    throw new Error("Ukuran permintaan maksimal 40 MB.");
  }
  return new Request("http://localhost", {
    method: "POST",
    headers: { "content-type": req.headers["content-type"] || "" },
    body: req,
    duplex: "half",
  }).formData();
}

async function readImage(file) {
  const extension = Object.hasOwn(imageTypes, file.type) && imageTypes[file.type];
  if (!extension || !file.size) throw new Error("Gunakan gambar JPG, PNG, WebP, GIF, atau AVIF.");
  const bytes = Buffer.from(await file.arrayBuffer());
  const hash = createHash("sha256").update(bytes).digest("hex");
  return { url: `/portfolio-content/images/${hash}.${extension}`, bytes };
}

function saveRow(rows, collection, index, values, uploads) {
  const fields = Object.fromEntries(writableFields[collection].map((key) => [key, values[key]]));
  if (typeof fields.title !== "string" || !fields.title.trim()) {
    throw new Error("Judul wajib diisi.");
  }

  if (collection === "projects") {
    for (const link of [fields.link, fields.github_url]) {
      if (link && !["http:", "https:"].includes(new URL(link, "https://localhost").protocol)) {
        throw new Error("Gunakan tautan HTTP atau HTTPS.");
      }
    }
    fields.images = [...fields.images, ...uploads.map(({ url }) => url)];
    if (!fields.images.every((url) => typeof url === "string" && imagePath.test(url))) {
      throw new Error("Gambar proyek harus berasal dari penyimpanan lokal.");
    }
    fields.image_url = fields.images[0] || "";
  } else {
    fields.image_url = uploads[0]?.url || fields.image_url;
    if (!imagePath.test(fields.image_url)) throw new Error("Unggah gambar sertifikat.");
    fields.issue_date ||= null;
  }

  if (index >= 0) {
    rows[index] = { ...rows[index], ...fields };
  } else {
    rows.push({
      id: randomUUID(),
      ...fields,
      order_index: rows.length ? (rows.at(-1).order_index ?? rows.length - 1) + 1 : 0,
      created_at: new Date().toISOString(),
    });
  }
}

function writeContent(publicDir, collection, { action, id, direction, values }, uploads) {
  const path = join(publicDir, "portfolio-content", `${collection}.json`);
  const rows = JSON.parse(readFileSync(path, "utf8"));
  const index = rows.findIndex((row) => row.id === id);
  if (index < 0 && (action !== "save" || id != null)) {
    throw new Error("Data sudah berubah. Muat ulang dashboard.");
  }

  if (action === "save") {
    saveRow(rows, collection, index, values, uploads);
    for (const { url, bytes } of uploads) {
      const image = join(publicDir, url);
      if (!existsSync(image)) writeFileSync(image, bytes);
    }
  } else if (action === "delete") {
    rows.splice(index, 1);
  } else if (action === "move" && ["up", "down"].includes(direction)) {
    const target = index + (direction === "up" ? -1 : 1);
    if (target < 0 || target >= rows.length) return;
    [rows[index], rows[target]] = [rows[target], rows[index]];
    rows.forEach((row, order) => { row.order_index = order; });
  } else {
    throw new Error("Aksi tidak valid.");
  }

  const temporaryPath = `${path}.${randomUUID()}.tmp`;
  try {
    writeFileSync(temporaryPath, JSON.stringify(rows, null, 2) + "\n");
    renameSync(temporaryPath, path);
  } finally {
    rmSync(temporaryPath, { force: true });
  }
}

export default function portfolioContent() {
  return {
    name: "portfolio-content",
    apply: "serve",
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const match = /^\/api\/portfolio-content\/(projects|certificates)$/.exec(req.url);
        if (!match) return next();
        if (req.method !== "POST" || !isLocalRequest(req)) {
          res.statusCode = 403;
          return res.end();
        }

        res.setHeader("Content-Type", "application/json");
        try {
          const form = await readMutation(req);
          const mutation = JSON.parse(form.get("mutation"));
          const uploads = await Promise.all(form.getAll("images").map(readImage));
          writeContent(server.config.publicDir, match[1], mutation, uploads);
          res.end(JSON.stringify({ ok: true }));
        } catch (error) {
          res.statusCode = 400;
          res.end(JSON.stringify({ message: error.message }));
        }
      });
    },
  };
}
