import type { Product } from "@/types";

function randomizeAmazonPrice(currentPrice: number): number {
  const change = (Math.random() * 0.2 - 0.1) * currentPrice;
  const nextPrice = Math.max(1, currentPrice + change);
  return Number(nextPrice.toFixed(2));
}

function productPriceSummary(product: Product) {
  return `${product.title} • ${product.sku} • $${product.amazonPrice.toFixed(2)}`;
}

export { randomizeAmazonPrice, productPriceSummary };
