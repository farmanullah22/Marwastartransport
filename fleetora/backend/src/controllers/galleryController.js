import GalleryItem from '../models/GalleryItem.js';
import cloudinary, { isCloudinaryConfigured } from '../config/cloudinary.js';

export async function getGalleryItems(req, res, next) {
  try {
    const { category } = req.query;
    const filter = { active: true };
    if (category && category !== 'all') {
      filter.category = category;
    }

    const items = await GalleryItem.find(filter)
      .sort({ featured: -1, sortOrder: 1, createdAt: -1 })
      .lean();

    res.json({ items, count: items.length });
  } catch (error) {
    next(error);
  }
}

export async function getAdminGalleryItems(_req, res, next) {
  try {
    const items = await GalleryItem.find({})
      .sort({ sortOrder: 1, createdAt: -1 })
      .lean();
    res.json({ items, count: items.length });
  } catch (error) {
    next(error);
  }
}

export async function createGalleryItem(req, res, next) {
  try {
    const item = await GalleryItem.create(req.body);
    res.status(201).json({ item, message: 'Gallery photo added successfully' });
  } catch (error) {
    next(error);
  }
}

export async function updateGalleryItem(req, res, next) {
  try {
    const item = await GalleryItem.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!item) {
      return res.status(404).json({ message: 'Gallery item not found' });
    }
    res.json({ item, message: 'Gallery photo updated successfully' });
  } catch (error) {
    next(error);
  }
}

export async function deleteGalleryItem(req, res, next) {
  try {
    const item = await GalleryItem.findByIdAndDelete(req.params.id);
    if (!item) {
      return res.status(404).json({ message: 'Gallery item not found' });
    }
    res.json({ message: 'Gallery photo deleted successfully' });
  } catch (error) {
    next(error);
  }
}

export async function uploadGalleryPhotos(req, res, next) {
  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ message: 'Please attach at least one image file' });
    }

    if (isCloudinaryConfigured()) {
      const uploaded = await Promise.all(
        req.files.map(
          (file) =>
            new Promise((resolve, reject) => {
              const stream = cloudinary.uploader.upload_stream(
                { folder: 'fleetora/gallery', resource_type: 'image' },
                (err, result) => {
                  if (err) return reject(err);
                  resolve({
                    url: result.secure_url,
                    publicId: result.public_id,
                    title: file.originalname.replace(/\.[^.]+$/, ''),
                  });
                }
              );
              stream.end(file.buffer);
            })
        )
      );
      return res.status(201).json({ images: uploaded });
    }

    const images = req.files.map((file) => ({
      url: `/uploads/gallery/${file.filename}`,
      publicId: file.filename,
      title: file.originalname.replace(/\.[^.]+$/, ''),
    }));

    return res.status(201).json({ images });
  } catch (error) {
    next(error);
  }
}
