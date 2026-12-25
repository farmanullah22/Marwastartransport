import mongoose from 'mongoose';

const imageSchema = new mongoose.Schema(
  {
    url: { type: String, required: true, trim: true },
    alt: { type: String, default: 'Commercial vehicle image', trim: true },
    publicId: { type: String, default: '' },
  },
  { _id: false }
);

const vehicleSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Vehicle name is required'],
      trim: true,
      maxlength: 140,
    },
    slug: {
      type: String,
      unique: true,
      trim: true,
      lowercase: true,
    },
    brand: {
      type: String,
      required: [true, 'Brand is required'],
      trim: true,
    },
    model: {
      type: String,
      required: [true, 'Model is required'],
      trim: true,
    },
    year: {
      type: Number,
      default: null,
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      trim: true,
      maxlength: 2000,
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      trim: true,
      default: 'Refrigerated Commercial Truck',
    },
    specifications: {
      loadCapacity: { type: String, default: 'Configurable', trim: true },
      cargoDimensions: { type: String, default: 'Configurable', trim: true },
      temperatureRange: { type: String, default: 'Configurable', trim: true },
      transmission: { type: String, default: 'Configurable', trim: true },
      fuelType: { type: String, default: 'Diesel', trim: true },
      refrigerationUnit: { type: String, default: 'Roof-mounted unit', trim: true },
    },
    rentalPricing: {
      daily: { type: Number, default: null, min: 0 },
      weekly: { type: Number, default: null, min: 0 },
      monthly: { type: Number, default: null, min: 0 },
      currency: { type: String, default: 'AED', trim: true },
      showPricing: { type: Boolean, default: false },
    },
    rentalDurations: {
      type: [String],
      default: ['Daily', 'Weekly', 'Monthly', 'Long-Term'],
    },
    images: {
      type: [imageSchema],
      default: [],
    },
    availability: {
      type: String,
      enum: ['Available', 'Rented', 'Maintenance', 'Unavailable'],
      default: 'Available',
    },
    active: {
      type: Boolean,
      default: true,
    },
    featured: {
      type: Boolean,
      default: true,
    },
    isSampleData: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

vehicleSchema.index({ category: 1, availability: 1, active: 1 });
vehicleSchema.index({ name: 'text', brand: 'text', model: 'text', description: 'text' });

vehicleSchema.pre('validate', function generateSlug(next) {
  if (!this.slug && this.name) {
    const base = this.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
    this.slug = `${base}-${Date.now().toString(36).slice(-4)}`;
  }
  next();
});

export default mongoose.model('Vehicle', vehicleSchema);
