import mongoose from "mongoose";

export async function connectDatabase() {
  const uri = process.env.MONGODB_URI ||
    (process.env.NODE_ENV === "production"
      ? ""
      : "mongodb://127.0.0.1:27017/lucknow_commercial");
  if (!uri) {
    throw new Error(
      "MONGODB_URI is required in production. Add it in Hostinger environment variables and restart the Node application.",
    );
  }
  await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 });
  console.log(`MongoDB connected: ${mongoose.connection.name}`);
}

export async function disconnectDatabase() {
  await mongoose.disconnect();
}
