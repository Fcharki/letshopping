import mongoose from "mongoose";
import colors from "colors";

export const connectDB = async () => {
  const localUri = process.env.LOCAL_MONGODB_URL;
  // Accept the common Atlas variable name (MONGODB_URI) as an alias.
  const cloudUri = process.env.CLOUD_MONGODB_URL || process.env.MONGODB_URI;
  const preferCloud = process.env.NODE_ENV === "production";
  const uri = preferCloud ? cloudUri || localUri : localUri || cloudUri;

  if (!uri) {
    throw new Error(
      "No MongoDB connection string found. Set LOCAL_MONGODB_URL, CLOUD_MONGODB_URL, or MONGODB_URI."
    );
  }

  const conn = await mongoose.connect(uri);
  console.log(`MongoDB Connected to : ${conn.connection.host}`.cyan.underline.bold);
  return conn;
};

export const disconnectDB = async () => {
  await mongoose.disconnect();
};
