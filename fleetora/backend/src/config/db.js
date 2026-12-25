import mongoose from 'mongoose';

let memoryServer = null;

export async function connectDB(uriOverride) {
  const mongoUri = uriOverride || process.env.MONGO_URI;

  if (process.env.USE_IN_MEMORY_DB === 'true' && !uriOverride) {
    const { MongoMemoryServer } = await import('mongodb-memory-server');
    memoryServer = await MongoMemoryServer.create();
    const uri = memoryServer.getUri();
    await mongoose.connect(uri);
    console.log('[DB] Connected to in-memory MongoDB (development/test mode)');
    return mongoose.connection;
  }

  if (!mongoUri) {
    throw new Error('MONGO_URI environment variable is not defined.');
  }

  await mongoose.connect(mongoUri);
  console.log(`[DB] Connected to MongoDB: ${mongoose.connection.host}`);
  return mongoose.connection;
}

export async function disconnectDB() {
  await mongoose.disconnect();
  if (memoryServer) {
    await memoryServer.stop();
    memoryServer = null;
  }
}
