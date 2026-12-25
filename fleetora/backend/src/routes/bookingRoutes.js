import express from 'express';
import rateLimit from 'express-rate-limit';
import { body, param } from 'express-validator';
import {
  createBooking,
  getBookings,
  getBookingById,
  updateBookingStatus,
} from '../controllers/bookingController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';
import { handleValidationErrors } from '../middleware/validateRequest.js';

const router = express.Router();

const bookingLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 30,
  message: { message: 'Too many rental requests from this address. Please try again shortly.' },
  standardHeaders: true,
  legacyHeaders: false,
});

router.post(
  '/',
  bookingLimiter,
  [
    body('customerName').trim().isLength({ min: 2, max: 120 }).withMessage('Full name is required'),
    body('email').isEmail().withMessage('Valid email address is required'),
    body('phone')
      .trim()
      .matches(/^\+?[0-9\s-]{8,20}$/)
      .withMessage('Valid UAE or international phone number is required'),
    body('vehicle').isMongoId().withMessage('Valid vehicle selection is required'),
    body('startDate').isISO8601().withMessage('Valid rental start date is required'),
    body('rentalDuration')
      .isIn(['Daily', 'Weekly', 'Monthly', 'Long-Term'])
      .withMessage('Valid rental duration is required'),
    body('driverPreference')
      .isIn(['With Driver', 'Without Driver'])
      .withMessage('Valid driver preference is required'),
    body('pickupLocation')
      .trim()
      .isLength({ min: 2, max: 200 })
      .withMessage('Pickup location is required'),
  ],
  handleValidationErrors,
  createBooking
);

router.get('/', protect, authorize('admin', 'manager'), getBookings);

router.get(
  '/:id',
  protect,
  authorize('admin', 'manager'),
  [param('id').isMongoId().withMessage('Invalid booking ID')],
  handleValidationErrors,
  getBookingById
);

router.patch(
  '/:id/status',
  protect,
  authorize('admin', 'manager'),
  [
    param('id').isMongoId().withMessage('Invalid booking ID'),
    body('status')
      .isIn(['Pending', 'Confirmed', 'Rejected', 'Completed', 'Cancelled'])
      .withMessage('Invalid booking status'),
  ],
  handleValidationErrors,
  updateBookingStatus
);

export default router;
