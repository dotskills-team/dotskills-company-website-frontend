import mongoose from "mongoose";

/**
 * One shared connection per server instance. In dev (hot reload) and on
 * serverless, modules can be re-evaluated, so the promise lives on globalThis.
 */
const globalForMongoose = globalThis as unknown as {
  __mongoosePromise?: Promise<typeof mongoose> | undefined;
};

export const connectDatabase = async (): Promise<void> => {
  if (mongoose.connection.readyState === 1) return;

  const mongoUri = process.env.MONGODB_URI;
  if (!mongoUri) {
    throw new Error("MONGODB_URI is not configured");
  }

  if (!globalForMongoose.__mongoosePromise) {
    globalForMongoose.__mongoosePromise = mongoose
      .connect(mongoUri, { serverSelectionTimeoutMS: 8000 })
      .catch((error) => {
        globalForMongoose.__mongoosePromise = undefined;
        console.error("MongoDB connection failed");
        throw error;
      });
  }

  await globalForMongoose.__mongoosePromise;
};
