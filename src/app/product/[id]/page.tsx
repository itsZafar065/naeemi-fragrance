import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProductById, getProducts } from "@/lib/products";
import { ProductDetailClient } from "@/components/ProductDetailClient";

export const revalidate = 60;

export async function generateStaticParams() {
  const products = await getProducts();
  return products.map((product) => ({
    id: product.id,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const product = await getProductById(id);

  if (!product) {
    return {
      title: "Fragrance Not Found",
    };
  }

  const availableSizes =
    product.variants && product.variants.length > 0
      ? product.variants.map((v) => v.volume).join(", ")
      : product.volume || "50ml";

  const description = `${product.description} Scent category: ${product.category}. Available in ${availableSizes} at Naeemi Fragrance.`;

  return {
    title: product.name,
    description,
    openGraph: {
      title: `${product.name} | NAEEMI FRAGRANCE`,
      description,
      images: product.imageUrl && !product.imageUrl.startsWith("linear-gradient")
        ? [{ url: product.imageUrl, alt: product.name }]
        : undefined,
    },
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [product, allProducts] = await Promise.all([
    getProductById(id),
    getProducts(),
  ]);

  if (!product) {
    notFound();
  }

  const baseCurrentId = product.id.toString().split("-")[0];
  const relatedProducts = allProducts
    .filter((p) => p.id.toString() !== baseCurrentId)
    .slice(0, 3);

  return <ProductDetailClient product={product} relatedProducts={relatedProducts} />;
}
