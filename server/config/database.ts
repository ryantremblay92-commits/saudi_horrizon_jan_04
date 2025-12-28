import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const connectDB = async (retries = 5): Promise<void> => {
  while (retries > 0) {
    try {
      const conn = await mongoose.connect(process.env.DATABASE_URL!);

      console.log(`MongoDB Connected: ${conn.connection.host}`);

      mongoose.connection.on('error', (err: Error) => {
        console.error(`MongoDB connection error: ${err}`);
      });

      mongoose.connection.on('disconnected', () => {
        console.warn('MongoDB disconnected. Attempting to reconnect...');
      });

      mongoose.connection.on('reconnected', () => {
        console.info('MongoDB reconnected');
      });

      process.on('SIGINT', async () => {
        try {
          await mongoose.connection.close();
          console.log('MongoDB connection closed through app termination');
          process.exit(0);
        } catch (err) {
          console.error('Error during MongoDB shutdown:', err);
          process.exit(1);
        }
      });

      return;

    } catch (error) {
      console.error(`Error connecting to MongoDB: ${(error as Error).message}`);
      retries -= 1;
      console.log(`Retries left: ${retries}`);
      if (retries === 0) {
        console.error('Could not connect to MongoDB. Exiting...');
        process.exit(1);
      }
      await new Promise(resolve => setTimeout(resolve, 5000));
    }
  }
};

export {
  connectDB,
};
