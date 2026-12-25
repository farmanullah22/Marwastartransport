import express from 'express';
import { param } from 'express-validator';
import { getCustomers, getCustomerById } from '../controllers/customerController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';
import { handleValidationErrors } from '../middleware/validateRequest.js';

const router = express.Router();

router.get('/', protect, authorize('admin', 'manager'), getCustomers);
router.get(
  '/:id',
  protect,
  authorize('admin', 'manager'),
  [param('id').isMongoId().withMessage('Invalid customer ID')],
  handleValidationErrors,
  getCustomerById
);

export default router;
