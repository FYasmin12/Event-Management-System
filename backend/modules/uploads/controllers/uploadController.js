
import { Readable } from "node:stream";
import fs from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";
import { fileURLToPath } from "node:url";
import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const formats = {
  "image/jpeg": {
    valid: (b) =>
      b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff,
  },
  "image/png": {
    valid: (b) =>
      b.subarray(0, 8).equals(
        Buffer.from([137, 80, 78, 71, 13, 10, 26, 10])
      ),
  },
  "image/webp": {
    valid: (b) =>
      b.toString("ascii", 0, 4) === "RIFF" &&
      b.toString("ascii", 8, 12) === "WEBP",
  },
};

const uploadDirectory = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../../uploads");
const cloudinaryConfigured = Boolean(process.env.CLOUDINARY_CLOUD_NAME && process.env.CLOUDINARY_API_KEY && process.env.CLOUDINARY_API_SECRET);

async function saveLocalImage(file, contentType) {
  const extension = contentType === "image/jpeg" ? "jpg" : contentType === "image/png" ? "png" : "webp";
  const filename = `${Date.now()}-${randomUUID()}.${extension}`;
  await fs.mkdir(uploadDirectory, { recursive: true });
  await fs.writeFile(path.join(uploadDirectory, filename), file, { flag: "wx" });
  return `/uploads/${filename}`;
}

export async function uploadImage(req, res, next) {
  try {
    const format = formats[req.headers["content-type"]];
    const file = req.body;

    if (
      !format ||
      !Buffer.isBuffer(file) ||
      file.length < 16 ||
      file.length > 10 * 1024 * 1024 ||
      !format.valid(file)
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Choose a valid JPG, PNG, or WEBP image up to 10 MB.",
      });
    }

    if (!cloudinaryConfigured) {
      if (process.env.NODE_ENV === "production") {
        return res.status(503).json({ success: false, message: "Image hosting is not configured. Add Cloudinary credentials to the backend." });
      }
      const url = await saveLocalImage(file, req.headers["content-type"]);
      return res.status(201).json({ success: true, data: { url } });
    }

    try {
      const result = await new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          { folder: "adorn-events", resource_type: "image" },
          (error, uploadedImage) => error ? reject(error) : resolve(uploadedImage)
        );
        Readable.from([file]).pipe(stream);
      });
      return res.status(201).json({ success: true, data: { url: result.secure_url } });
    } catch (error) {
      // In local development keep uploads usable even while Cloudinary keys are
      // being configured. Production still requires Cloudinary and fails clearly.
      console.error("Cloudinary image upload failed", {
        name: error?.name,
        status: error?.http_code,
        reason: error?.http_code === 401
          ? "Cloudinary rejected the signature; check the API key and API secret pair."
          : "Cloudinary rejected the upload.",
      });
      if (process.env.NODE_ENV !== "production") {
        const url = await saveLocalImage(file, req.headers["content-type"]);
        return res.status(201).json({ success: true, data: { url } });
      }
      return res.status(503).json({
        success: false,
        message: "Cloudinary rejected the upload. Check the cloud name, API key, API secret, and upload permissions.",
      });
    }
  } catch (error) {
    return next(error);
  }
}
