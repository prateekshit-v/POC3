import mongoose from "mongoose";

export const connectDB = async (params) => {
  try {
    const dbUrl = process.env.MONGO_URL;
    const connect = await mongoose.connect(dbUrl);
    console.log(`MongoDB Connected: ${connect.connection.host}`);
  } catch (error) {
    console.log(`Error: ${error.message}`);
    process.exit(1);
  }
};
