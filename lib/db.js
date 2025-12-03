import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    await mongoose.connect(process.env.DATABASE_URI);
    console.log("MongoDB Connected");
  } catch (err) {
    console.log("DB Error: ", err);
  }
};