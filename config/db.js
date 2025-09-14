
const mongoose = require("mongoose");
require("dotenv").config();


const connectDB = async () => {
  try {
    const localUri = process.env.MONGO_URI_LOCAL;
    const onlineUri = process.env.MONGO_URI_ONLINE;
    const isProduction = process.env.NODE_ENV === 'production';
    const mongoUri = isProduction ? onlineUri : localUri;
    await mongoose.connect(mongoUri);
    console.log(`MongoDB connected successfully to ${isProduction ? 'production' : 'local'} database`);
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    process.exit(1);
  }
};

module.exports = connectDB;




