import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';

let mongod = null;

const connectDB = async () => {
  try {
    const connUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/tasktracker';
    console.log(`Connecting to MongoDB at: ${connUri}...`);
    
    // Set connection timeout to 3 seconds for faster fallback response
    const conn = await mongoose.connect(connUri, {
      serverSelectionTimeoutMS: 3000
    });
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.warn(`Local MongoDB Connection Failed: ${error.message}`);
    console.info('Initializing In-Memory MongoDB Server fallback...');
    
    try {
      mongod = await MongoMemoryServer.create();
      const uri = mongod.getUri();
      console.log(`In-Memory MongoDB started at: ${uri}`);
      const conn = await mongoose.connect(uri);
      console.log(`MongoDB (In-Memory) Connected: ${conn.connection.host}`);
    } catch (innerError) {
      console.error(`Failed to start In-Memory MongoDB: ${innerError.message}`);
      process.exit(1);
    }
  }
};

// Graceful shutdown helper
process.on('SIGTERM', async () => {
  if (mongod) {
    await mongod.stop();
  }
  process.exit(0);
});

export default connectDB;
