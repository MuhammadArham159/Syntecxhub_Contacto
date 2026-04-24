import mongoose from 'mongoose';

async function connectDB() {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI, {
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000
    });
    console.log(`✅  MongoDB: ${conn.connection.host}`);

    mongoose.connection.on('disconnected', () =>
      console.warn('⚠️   MongoDB disconnected. Reconnecting...')
    );
    mongoose.connection.on('reconnected', () =>
      console.log('✅  MongoDB reconnected')
    );
    mongoose.connection.on('error', (err) =>
      console.error('❌  MongoDB error:', err.message)
    );
  } catch (error) {
    console.error('❌  MongoDB connection failed:', error.message);
    console.error('    Check MONGODB_URI in your .env file');
    process.exit(1);
  }
}

export default connectDB;