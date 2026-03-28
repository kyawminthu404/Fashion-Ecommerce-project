import 'dotenv/config'
import app from './app.js'
import connectDB from './config/database.js'
import connectCloudinary from './config/cloudinary.js'

app.get('/', (req, res) => {
  res.send('API Working');
})

const startServer = async () => {
  try {
    await connectDB();
    await connectCloudinary();

    app.listen(process.env.PORT || 8000, () => {
      console.log(`Server is running on port : ${process.env.PORT}`);
    })
  } catch (error) {
    console.log('MongoDB connection failed !!!' ,error);
  }
}

startServer();