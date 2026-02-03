import mongoose from "mongoose";

const uri = process.env.MONGODB_URI;

if (!uri) {
  throw new Error("Please define the MONGODB_URI environment variable inside .env.local");
}

let cached = (global as typeof globalThis & { mongoose?: { conn: typeof mongoose | null; promise: Promise<typeof mongoose> | null } })
  .mongoose;

if (!cached) {
  cached = { conn: null, promise: null };
  (global as typeof globalThis & { mongoose?: typeof cached }).mongoose = cached;
}

export const connectToDatabase = async (): Promise<typeof mongoose> => {
  if (cached?.conn) {
    return cached.conn;
  }
  if (!cached?.promise) {
    cached!.promise = mongoose.connect(uri, {
      dbName: "ledger"
    });
  }
  cached!.conn = await cached!.promise;
  return cached!.conn;
};
