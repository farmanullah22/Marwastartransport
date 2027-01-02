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
      default: [
        'Mussafah Industrial Area',
        'Abu Dhabi City',
        'ICAD Abu Dhabi',
        'Mina Zayed',
        'Al Mafraq',
      ],
    },
    socialLinks: {
      instagram: { type: String, default: '', trim: true },
      linkedin: { type: String, default: '', trim: true },
      facebook: { type: String, default: '', trim: true },
    },
    websiteContent: {
      heroLabel: {
        type: String,
        default: 'COMMERCIAL VEHICLE RENTALS · ABU DHABI',
        trim: true,
      },
      heroHeadingLine1: {
        type: String,
        default: 'Commercial Vehicle &',
        trim: true,
      },
      heroHeadingLine2: {
        type: String,
        default: 'Refrigerated Truck Rental in Abu Dhabi',
        trim: true,
      },
      heroDescription: {
        type: String,
        default:
          'Reliable commercial vehicle rental and specialized transportation solutions for businesses in Abu Dhabi.',
        trim: true,
      },
      aboutSummary: {
        type: String,
        default:
          'Marwa Star Transport provides commercial vehicle rental and specialized transportation solutions for businesses in Abu Dhabi from our base in Mussafah Industrial Area.',
        trim: true,
      },
      trustHighlights: {
        type: [trustHighlightSchema],
        default: [
          {
            title: 'Abu Dhabi Operations',
            detail: 'Based in Mussafah Industrial Area serving businesses across Abu Dhabi.',
          },
          {
            title: 'Refrigerated & Commercial Fleet',
            detail: 'Refrigerated box trucks, chiller and freezer vehicles, vans, and pickups.',
          },
          {
            title: 'Flexible Rental Options',
            detail: 'Monthly, long-term, and operational rental arrangements tailored to your schedule.',
          },
          {
            title: 'Direct Enquiry Desk',
            detail: 'Fast quotation coordination via phone, WhatsApp, and online booking requests.',
          },
        ],
      },
    },
  },
  { timestamps: true }
);

export default mongoose.model('Setting', settingSchema);
