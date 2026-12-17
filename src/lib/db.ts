import { MongoClient, type MongoClientOptions } from "mongodb";
import { requireServerEnv } from "@/lib/env";

const uri = requireServerEnv("MONGODB_URI");
const options: MongoClientOptions = {
  maxPoolSize: 10,
  serverSelectionTimeoutMS: 5000,
};

if (
  process.env.NODE_ENV === "production" &&
  !uri.startsWith("mongodb+srv://") &&
  !/[?&](tls|ssl)=true\b/i.test(uri)
) {
  throw new Error("Production MongoDB connections must use TLS/SSL.");
}

// Reuse a single MongoClient promise across HMR reloads in dev and warm worker invocations in production.
const globalWithMongo = globalThis as typeof globalThis & {
  _mongoClientPromise?: Promise<MongoClient>;
};

if (!globalWithMongo._mongoClientPromise) {
  const client = new MongoClient(uri, options);
  globalWithMongo._mongoClientPromise = client.connect();
}

const clientPromise: Promise<MongoClient> = globalWithMongo._mongoClientPromise;

export async function getDb() {
  const connection = await clientPromise;
  return connection.db();
}

export default clientPromise;
