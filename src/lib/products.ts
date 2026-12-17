import { cache } from "react";
import { getDb } from "@/lib/db";
import type { Perfume } from "@/context/AdminContext";

/**
 * Fetches all products directly from MongoDB on the server,
 * memoized per-request with React.cache() to avoid duplicate DB queries
 * across generateMetadata, page, and nested components.
 */
export const getProducts = cache(async (): Promise<Perfume[]> => {
  try {
    const db = await getDb();
    const docs = await db
      .collection("products")
      .find({}, { projection: { _id: 0 } })
      .toArray();
    return docs as unknown as Perfume[];
  } catch (error) {
    console.error("Failed to fetch products on server:", error);
    return [];
  }
});

/**
 * Fetches a single product by its string `id` on the server,
 * memoized per-request with React.cache() so generateMetadata and Page share one query.
 */
export const getProductById = cache(async (id: string): Promise<Perfume | null> => {
  try {
    const db = await getDb();
    const doc = await db
      .collection("products")
      .findOne({ id }, { projection: { _id: 0 } });
    return (doc as unknown as Perfume) || null;
  } catch (error) {
    console.error(`Failed to fetch product ${id} on server:`, error);
    return null;
  }
});
