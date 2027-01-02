import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { connectDB, disconnectDB } from '../config/db.js';
import User from '../models/User.js';
import Vehicle from '../models/Vehicle.js';
import Setting from '../models/Setting.js';
import GalleryItem from '../models/GalleryItem.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, '../../.env') });

export async function seedDatabase({ closeConnection = false } = {}) {
  const adminEmail = process.env.ADMIN_SEED_EMAIL || 'admin@fleetora.ae';
  const adminPassword = process.env.ADMIN_SEED_PASSWORD || 'FleetoraAdmin@2026!';
  const adminName = process.env.ADMIN_SEED_NAME || 'Fleetora Administrator';

  const existingAdmin = await User.findOne({ email: adminEmail });
  if (!existingAdmin) {
    await User.create({
      name: adminName,
      email: adminEmail,
      password: adminPassword,
      role: 'admin',
    });
    console.log(`[Seed] Created admin user: ${adminEmail}`);
  }

  const existingSettings = await Setting.findOne({});
  if (!existingSettings) {
    await Setting.create({});
    console.log('[Seed] Created default website settings');
  }

  const existingVehicles = await Vehicle.countDocuments({});
  if (existingVehicles === 0) {
    await Vehicle.create({
      name: 'Isuzu Refrigerated Box Truck',
      slug: 'isuzu-refrigerated-box-truck',
      brand: 'Isuzu',
      model: 'Commercial Series (Sample)',
      year: null,
      category: 'Refrigerated Commercial Truck',
      description:
        'White commercial refrigerated box truck with a roof-mounted refrigeration unit, designed for temperature-controlled commercial transportation in Abu Dhabi. (Development sample record — update exact specifications and pricing in the Admin Dashboard.)',
      specifications: {
        loadCapacity: 'Configurable (Placeholder)',
        cargoDimensions: 'Configurable (Placeholder)',
        temperatureRange: 'Chilled / Frozen Configurable',
        transmission: 'Configurable (Placeholder)',
        fuelType: 'Diesel',
        refrigerationUnit: 'Roof-mounted commercial cooling unit',
      },
      rentalPricing: {
        daily: null,
        weekly: null,
        monthly: null,
        currency: 'AED',
        showPricing: false,
      },
      rentalDurations: ['Daily', 'Weekly', 'Monthly', 'Long-Term'],
      images: [
        {
          url: '/images/isuzu-front.webp',
          alt: 'White Isuzu commercial refrigerated box truck with roof-mounted refrigeration unit',
        },
        {
          url: '/images/isuzu-cargo.webp',
          alt: 'Insulated stainless steel refrigerated cargo box interior',
        },
      ],
      availability: 'Available',
      active: true,
      featured: true,
      isSampleData: true,
    });
    console.log('[Seed] Created sample Isuzu Refrigerated Box Truck');
  }

  const existingGallery = await GalleryItem.countDocuments({});
  if (existingGallery === 0) {
    await GalleryItem.insertMany([
      {
        title: 'Isuzu Refrigerated Box Truck — Exterior',
        caption:
          'White commercial refrigerated box truck with roof-mounted cooling unit for Abu Dhabi cold-chain transport.',
        category: 'Refrigerated Fleet',
        imageUrl: '/images/isuzu-front.webp',
        featured: true,
        active: true,
        sortOrder: 1,
      },
      {
        title: 'Food-Grade Insulated Cargo Interior',
        caption:
          'Clean stainless steel and ribbed aluminum refrigerated cargo bay ready for temperature-controlled loads in Abu Dhabi.',
        category: 'Vehicles',
        imageUrl: '/images/isuzu-cargo.webp',
        featured: true,
        active: true,
        sortOrder: 2,
      },
      {
        title: 'Abu Dhabi Commercial Dispatch Operations',
        caption:
          'Serving commercial businesses across Mussafah Industrial Area and Abu Dhabi.',
        category: 'Operations',
        imageUrl: '/images/hero-truck.webp',
        featured: false,
        active: true,
        sortOrder: 3,
      },
    ]);
    console.log('[Seed] Created sample Gallery items');
  }

  if (closeConnection) {
    await disconnectDB();
  }
}

// Run directly via `npm run seed`
const isDirectExecution = process.argv[1] && process.argv[1].endsWith('seed.js');
if (isDirectExecution) {
  connectDB()
    .then(() => seedDatabase({ closeConnection: true }))
    .then(() => {
      console.log('[Seed] Completed successfully');
      process.exit(0);
    })
    .catch((err) => {
      console.error('[Seed] Error:', err);
      process.exit(1);
    });
}
