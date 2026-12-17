import React from "react";
import { getProducts } from "@/lib/products";
import { WishlistClient } from "@/components/WishlistClient";

export const revalidate = 60;

export default async function WishlistPage() {
  const products = await getProducts();
  return <WishlistClient products={products} />;
}
