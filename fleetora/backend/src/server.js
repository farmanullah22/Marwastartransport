import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import app from './app.js';
import { connectDB } from './config/db.js';
import { seedDatabase } from './utils/seed.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, '../.env') });

const PORT = Number(process.env.PORT) || 5000;

async function startServer() {
  try {
    await connectDB();

    if (process.env.AUTO_SEED_DEV === 'true' && process.env.NODE_ENV !== 'production') {
      await seedDatabase({ closeConnection: false });
    }

    app.listen(PORT, () => {
      console.log(`[Server] FLEETORA API running on port ${PORT} (${process.env.NODE_ENV || 'development'})`);
    });
  } catch (error) {
    console.error('[Server] Startup failed:', error);
    process.exit(1);
  }
}

startServer();
