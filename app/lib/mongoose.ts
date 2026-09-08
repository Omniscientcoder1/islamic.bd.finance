import mongoose from 'mongoose';

/**
 * Secure MongoDB connection with proper singleton pattern
 * Uses Mongoose's built-in connection state tracking
 */
export async function connectToDatabase(): Promise<void> {
  // Check if already connected using Mongoose's internal state
  // 0 = disconnected, 1 = connected, 2 = connecting, 3 = disconnecting
  if (mongoose.connection.readyState === 1) {
    return;
  }

  // If currently connecting, wait for it to complete
  if (mongoose.connection.readyState === 2) {
    await new Promise((resolve) => {
      mongoose.connection.once('connected', resolve);
    });
    return;
  }

  if (!process.env.MONGO_URI) {
    throw new Error('MONGO_URI is not defined in the .env file');
  }

  try {
    await mongoose.connect(process.env.MONGO_URI, {
      dbName: 'contact_db',
      maxPoolSize: 10, // Connection pool size
      minPoolSize: 2,
      serverSelectionTimeoutMS: 5000, // Timeout after 5s
      socketTimeoutMS: 45000, // Close sockets after 45s of inactivity
    });

    console.log('✅ Connected to MongoDB securely');
  } catch (error: any) {
    console.error('❌ MongoDB connection error:', error.message);
    throw new Error('Database connection failed');
  }
}
