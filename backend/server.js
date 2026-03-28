import dotenv from 'dotenv'
import app from './app.js'
import connectDB from './config/database.js'
import connectCloudinary from './config/cloudinary.js'

dotenv.config({
  path: './.env'
})

const startServer = async () => {
  try {
    await connectDB();
    await connectCloudinary();

    app.on('error', () => {
      console.log('Error', error);
      throw error;
    });

    app.listen(process.env.PORT || 8000, () => {
      console.log(`Server is running on port : ${process.env.PORT}`);
    })
  } catch (error) {
    console.log('MongoDB connection failed !!!' ,error);
  }
}

startServer();