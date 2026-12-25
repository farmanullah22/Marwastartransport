import mongoose from 'mongoose';

const trustHighlightSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    detail: { type: String, required: true, trim: true },
  },
  { _id: false }
);

const settingSchema = new mongoose.Schema(
  {
    businessName: {
      type: String,
      default: 'Marwa Star Transport',
      trim: true,
    },
    logo: {
      type: String,
      default: '/images/logo.png',
      trim: true,
    },
    tagline: {
      type: String,
      default: 'Your Business Needs. Our Fleet Delivers.',
      trim: true,
    },
    contactNumber: {
      type: String,
      default: '+971 50 1279944',
      trim: true,
    },
    whatsappNumber: {
      type: String,
      default: '971501279944',
      trim: true,
    },
    email: {
      type: String,
      default: 'zarmuhammad1zm@gmail.com',
      trim: true,
    },
    address: {
      type: String,
      default: 'Mussafah Industrial Area, Abu Dhabi, United Arab Emirates',
      trim: true,
    },
    mapEmbedUrl: {
      type: String,
      default:
        'https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3634.4227093256804!2d54.50202177535514!3d24.366594278255008!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMjTCsDIxJzU5LjciTiA1NMKwMzAnMTYuNiJF!5e0!3m2!1sen!2s!4v1798128307152!5m2!1sen!2s',
      trim: true,
    },
    serviceAreas: {
      type: [String],
      default: ['Abu Dhabi', 'Dubai', 'Sharjah', 'Ajman', 'UAE-Wide Commercial Routes'],
    },
    socialLinks: {
      instagram: { type: String, default: '', trim: true },
      linkedin: { type: String, default: '', trim: true },
      facebook: { type: String, default: '', trim: true },
    },
    websiteContent: {
      heroLabel: { type: String, default: 'COMMERCIAL VEHICLE RENTALS · UAE', trim: true },
      heroHeadingLine1: { type: String, default: 'YOUR BUSINESS NEEDS.', trim: true },
      heroHeadingLine2: { type: String, default: 'OUR FLEET DELIVERS.', trim: true },
      heroDescription: {
        type: String,
        default: 'Reliable refrigerated truck rental solutions designed to keep your business moving.',
        trim: true,
      },
      aboutSummary: {
        type: String,
        default:
          'Marwa Star Transport provides temperature-controlled commercial box trucks for businesses and individuals across the United Arab Emirates.',
        trim: true,
      },
      trustHighlights: {
        type: [trustHighlightSchema],
        default: [
          {
            title: '24/7 Transport Support',
            detail: 'Round-the-clock dispatch coordination and commercial rental assistance.',
          },
          {
            title: '1–10 TON Fleet Options',
            detail: 'Commercial refrigerated box trucks sized from 1 to 10 ton payloads.',
          },
          {
            title: 'UAE-WIDE Service Coverage',
            detail: 'Serving Abu Dhabi, Dubai, Sharjah, and inter-emirate commercial routes.',
          },
          {
            title: 'Flexible Rental Terms',
            detail: 'Daily, weekly, monthly, and long-term business rental plans.',
          },
        ],
      },
    },
  },
  { timestamps: true }
);

export default mongoose.model('Setting', settingSchema);
