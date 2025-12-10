import mongoose from "mongoose";

export const connectDB = async () => {
  if (mongoose.connection.readyState === 1) {
    return; // already connected
  }

  try {
    await mongoose.connect(process.env.DATABASE_URI, {
      dbName: "taskflow",
    });
    console.log("MongoDB Connected");
  } catch (err) {
    console.log("DB Error: ", err);
  }
};