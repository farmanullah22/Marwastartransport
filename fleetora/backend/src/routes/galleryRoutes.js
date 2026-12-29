import express from 'express';
import { body, param } from 'express-validator';
import {
  getGalleryItems,
  getAdminGalleryItems,
  createGalleryItem,
  updateGalleryItem,
  deleteGalleryItem,
  uploadGalleryPhotos,
} from '../controllers/galleryController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';
import { uploadGalleryImages } from '../middleware/uploadMiddleware.js';
import { handleValidationErrors } from '../middleware/validateRequest.js';

const router = express.Router();

router.get('/', getGalleryItems);
router.get('/admin/list', protect, authorize('admin', 'manager'), getAdminGalleryItems);

router.post(
  '/upload',
  protect,
  authorize('admin', 'manager'),
  uploadGalleryImages.array('images', 10),
  uploadGalleryPhotos
);

router.post(
  '/',
  protect,
  authorize('admin', 'manager'),
  [
    body('title').trim().notEmpty().withMessage('Title is required'),
    body('imageUrl').trim().notEmpty().withMessage('Image URL is required'),
    body('category')
      .optional()
      .isIn(['Vehicles', 'Refrigerated Fleet', 'Operations', 'Business & Facilities'])
      .withMessage('Invalid gallery category'),
  ],
  handleValidationErrors,
  createGalleryItem
);

router.put(
  '/:id',
  protect,
  authorize('admin', 'manager'),
  [param('id').isMongoId().withMessage('Invalid gallery item ID')],
  handleValidationErrors,
  updateGalleryItem
);

router.delete(
  '/:id',
  protect,
  authorize('admin', 'manager'),
  [param('id').isMongoId().withMessage('Invalid gallery item ID')],
  handleValidationErrors,
  deleteGalleryItem
);

export default router;
