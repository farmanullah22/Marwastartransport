import fs from 'fs';
import path from 'path';
import multer from 'multer';
import { isCloudinaryConfigured } from '../config/cloudinary.js';

const uploadDir = path.resolve(process.cwd(), 'uploads', 'vehicles');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const diskStorage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, uploadDir),
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    const safeName = `${Date.now()}-${Math.round(Math.random() * 1e6)}${ext}`;
    cb(null, safeName);
  },
});

const storage = isCloudinaryConfigured() ? multer.memoryStorage() : diskStorage;

function fileFilter(_req, file, cb) {
  const allowed = ['image/jpeg', 'image/png', 'image/webp'];
  if (!allowed.includes(file.mimetype)) {
    const err = new Error('Only JPG, PNG, and WEBP image files are permitted');
    err.statusCode = 400;
    return cb(err, false);
  }
  cb(null, true);
}

export const uploadVehicleImages = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024,
    files: 6,
  },
});
