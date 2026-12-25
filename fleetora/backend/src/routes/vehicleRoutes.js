import express from 'express';
import { body, param } from 'express-validator';
import {
  getVehicles,
  getAdminVehicles,
  getVehicleById,
  createVehicle,
  updateVehicle,
  deleteVehicle,
  uploadImages,
} from '../controllers/vehicleController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';
import { uploadVehicleImages } from '../middleware/uploadMiddleware.js';
import { handleValidationErrors } from '../middleware/validateRequest.js';

const router = express.Router();

router.get('/', getVehicles);
router.get('/admin/list', protect, authorize('admin', 'manager'), getAdminVehicles);

router.post(
  '/upload',
  protect,
  authorize('admin', 'manager'),
  uploadVehicleImages.array('images', 6),
  uploadImages
);

router.get('/:id', getVehicleById);

router.post(
  '/',
  protect,
  authorize('admin', 'manager'),
  [
    body('name').trim().notEmpty().withMessage('Vehicle name is required'),
    body('brand').trim().notEmpty().withMessage('Brand is required'),
    body('model').trim().notEmpty().withMessage('Model is required'),
    body('description').trim().notEmpty().withMessage('Description is required'),
    body('category').trim().notEmpty().withMessage('Category is required'),
  ],
  handleValidationErrors,
  createVehicle
);

router.put(
  '/:id',
  protect,
  authorize('admin', 'manager'),
  [param('id').isMongoId().withMessage('Invalid vehicle ID')],
  handleValidationErrors,
  updateVehicle
);

router.delete(
  '/:id',
  protect,
  authorize('admin', 'manager'),
  [param('id').isMongoId().withMessage('Invalid vehicle ID')],
  handleValidationErrors,
  deleteVehicle
);

export default router;
