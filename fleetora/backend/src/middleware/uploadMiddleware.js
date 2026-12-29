import fs from 'fs';
import path from 'path';
import multer from 'multer';
import { isCloudinaryConfigured } from '../config/cloudinary.js';

function ensureDir(dirPath) {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
}

function createDiskStorage(subfolder) {
  const targetDir = path.resolve(process.cwd(), 'uploads', subfolder);
  ensureDir(targetDir);
  return multer.diskStorage({
    destination: (_req, _file, cb) => cb(null, targetDir),
    filename: (_req, file, cb) => {
      const ext = path.extname(file.originalname).toLowerCase();
      const safeName = `${Date.now()}-${Math.round(Math.random() * 1e6)}${ext}`;
      cb(null, safeName);
    },
  });
}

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
  storage: isCloudinaryConfigured() ? multer.memoryStorage() : createDiskStorage('vehicles'),
  fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024,
    files: 6,
  },
});

export const uploadGalleryImages = multer({
  storage: isCloudinaryConfigured() ? multer.memoryStorage() : createDiskStorage('gallery'),
  fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024,
    files: 10,
  },
});
