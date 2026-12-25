import mongoose from 'mongoose';
import Vehicle from '../models/Vehicle.js';
import cloudinary, { isCloudinaryConfigured } from '../config/cloudinary.js';

export async function getVehicles(req, res, next) {
  try {
    const { search, category, availability, duration, featured, sort = 'newest' } = req.query;

    const filter = { active: true };

    if (category && category !== 'all') {
      filter.category = category;
    }
    if (availability && availability !== 'all') {
      filter.availability = availability;
    }
    if (duration && duration !== 'all') {
      filter.rentalDurations = duration;
    }
    if (featured === 'true') {
      filter.featured = true;
    }
    if (search && search.trim()) {
      const regex = new RegExp(search.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
      filter.$or = [
        { name: regex },
        { brand: regex },
        { model: regex },
        { category: regex },
        { description: regex },
      ];
    }

    let sortObj = { featured: -1, createdAt: -1 };
    if (sort === 'name_asc') sortObj = { name: 1 };
    if (sort === 'name_desc') sortObj = { name: -1 };
    if (sort === 'price_asc') sortObj = { 'rentalPricing.daily': 1, createdAt: -1 };
    if (sort === 'price_desc') sortObj = { 'rentalPricing.daily': -1, createdAt: -1 };

    const vehicles = await Vehicle.find(filter).sort(sortObj).lean();
    res.json({ vehicles, count: vehicles.length });
  } catch (error) {
    next(error);
  }
}

export async function getAdminVehicles(req, res, next) {
  try {
    const vehicles = await Vehicle.find({}).sort({ createdAt: -1 }).lean();
    res.json({ vehicles, count: vehicles.length });
  } catch (error) {
    next(error);
  }
}

export async function getVehicleById(req, res, next) {
  try {
    const { id } = req.params;
    const query = mongoose.Types.ObjectId.isValid(id)
      ? { _id: id, active: true }
      : { slug: id.toLowerCase(), active: true };

    const vehicle = await Vehicle.findOne(query).lean();
    if (!vehicle) {
      return res.status(404).json({ message: 'Vehicle not found' });
    }

    const relatedVehicles = await Vehicle.find({
      _id: { $ne: vehicle._id },
      active: true,
    })
      .sort({ featured: -1, createdAt: -1 })
      .limit(3)
      .lean();

    res.json({ vehicle, relatedVehicles });
  } catch (error) {
    next(error);
  }
}

export async function createVehicle(req, res, next) {
  try {
    const vehicle = await Vehicle.create(req.body);
    res.status(201).json({ vehicle, message: 'Vehicle created successfully' });
  } catch (error) {
    next(error);
  }
}

export async function updateVehicle(req, res, next) {
  try {
    const { id } = req.params;
    const vehicle = await Vehicle.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!vehicle) {
      return res.status(404).json({ message: 'Vehicle not found' });
    }
    res.json({ vehicle, message: 'Vehicle updated successfully' });
  } catch (error) {
    next(error);
  }
}

export async function deleteVehicle(req, res, next) {
  try {
    const { id } = req.params;
    const vehicle = await Vehicle.findByIdAndDelete(id);
    if (!vehicle) {
      return res.status(404).json({ message: 'Vehicle not found' });
    }
    res.json({ message: 'Vehicle deleted successfully' });
  } catch (error) {
    next(error);
  }
}

export async function uploadImages(req, res, next) {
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
                { folder: 'fleetora/vehicles', resource_type: 'image' },
                (err, result) => {
                  if (err) return reject(err);
                  resolve({
                    url: result.secure_url,
                    publicId: result.public_id,
                    alt: file.originalname.replace(/\.[^.]+$/, ''),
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
      url: `/uploads/vehicles/${file.filename}`,
      publicId: file.filename,
      alt: file.originalname.replace(/\.[^.]+$/, ''),
    }));

    return res.status(201).json({ images });
  } catch (error) {
    next(error);
  }
}
