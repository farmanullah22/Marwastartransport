import express from 'express';
import rateLimit from 'express-rate-limit';
import { body, param } from 'express-validator';
import {
  createEnquiry,
  getEnquiries,
  getEnquiryById,
  updateEnquiryStatus,
} from '../controllers/enquiryController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';
import { handleValidationErrors } from '../middleware/validateRequest.js';

const router = express.Router();

const enquiryLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 30,
  message: { message: 'Too many enquiries submitted. Please try again shortly.' },
  standardHeaders: true,
  legacyHeaders: false,
});

router.post(
  '/',
  enquiryLimiter,
  [
    body('name').trim().isLength({ min: 2, max: 120 }).withMessage('Name is required'),
    body('email').isEmail().withMessage('Valid email address is required'),
    body('phone')
      .trim()
      .matches(/^\+?[0-9\s-]{8,20}$/)
      .withMessage('Valid phone number is required'),
    body('message').trim().isLength({ min: 5, max: 3000 }).withMessage('Message is required'),
  ],
  handleValidationErrors,
  createEnquiry
);

router.get('/', protect, authorize('admin', 'manager'), getEnquiries);

router.get(
  '/:id',
  protect,
  authorize('admin', 'manager'),
  [param('id').isMongoId().withMessage('Invalid enquiry ID')],
  handleValidationErrors,
  getEnquiryById
);

router.patch(
  '/:id/status',
  protect,
  authorize('admin', 'manager'),
  [
    param('id').isMongoId().withMessage('Invalid enquiry ID'),
    body('status').isIn(['New', 'In Progress', 'Resolved']).withMessage('Invalid enquiry status'),
  ],
  handleValidationErrors,
  updateEnquiryStatus
);

export default router;
