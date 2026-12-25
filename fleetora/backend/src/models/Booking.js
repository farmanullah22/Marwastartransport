import mongoose from 'mongoose';

const bookingSchema = new mongoose.Schema(
  {
    reference: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      uppercase: true,
    },
    customerName: {
      type: String,
      required: [true, 'Customer full name is required'],
      trim: true,
      maxlength: 120,
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email address'],
    },
    phone: {
      type: String,
      required: [true, 'Phone number is required'],
      trim: true,
      maxlength: 30,
    },
    companyName: {
      type: String,
      default: '',
      trim: true,
      maxlength: 150,
    },
    customer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Customer',
    },
    vehicle: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Vehicle',
      required: [true, 'Selected vehicle is required'],
    },
    startDate: {
      type: Date,
      required: [true, 'Rental start date is required'],
    },
    endDate: {
      type: Date,
      required: [true, 'Rental end date is required'],
    },
    rentalDuration: {
      type: String,
      enum: ['Daily', 'Weekly', 'Monthly', 'Long-Term'],
      required: [true, 'Rental duration is required'],
    },
    driverPreference: {
      type: String,
      enum: ['With Driver', 'Without Driver'],
      required: [true, 'Driver preference is required'],
    },
    pickupLocation: {
      type: String,
      required: [true, 'Pickup location is required'],
      trim: true,
      maxlength: 200,
    },
    additionalRequirements: {
      type: String,
      default: '',
      trim: true,
      maxlength: 2000,
    },
    status: {
      type: String,
      enum: ['Pending', 'Confirmed', 'Rejected', 'Completed', 'Cancelled'],
      default: 'Pending',
    },
    adminNotes: {
      type: String,
      default: '',
      trim: true,
      maxlength: 2000,
    },
  },
  {
    timestamps: true,
  }
);

bookingSchema.index({ vehicle: 1, status: 1, startDate: 1, endDate: 1 });
bookingSchema.index({ status: 1, createdAt: -1 });
bookingSchema.index({ email: 1 });

export default mongoose.model('Booking', bookingSchema);
