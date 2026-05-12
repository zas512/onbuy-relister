import { products, stores, rules, nextId, userId } from "@/services/mock-db";
import type { Product, Store, Rule, StoreStatus } from "@/types";

const sampleTitles = [
  "Warehouse Essentials Pack",
  "Smart Home Energy Bundle",
  "Everyday Kitchen Assistant",
  "Premium Travel Organizer",
  "Office Productivity Kit",
  "Compact Outdoor Lantern",
  "Luxury Bath Set",
  "Wireless Accessory Station",
  "Eco-Friendly Storage Kit",
  "Portable Charging Hub",
];

function getStoresForUser(currentUserId: string): Store[] {
  return stores.filter((item) => item.userId === currentUserId);
}

function createStore(data: Omit<Store, "id" | "userId">): Store {
  const store: Store = {
    ...data,
    id: nextId("store"),
    userId,
  };
  stores.push(store);
  return store;
}

function updateStore(storeId: string, data: Partial<Omit<Store, "id" | "userId" | "platform">>): Store | undefined {
  const store = stores.find((item) => item.id === storeId);
  if (!store) return undefined;
  Object.assign(store, data);
  return store;
}

function deleteStore(storeId: string): boolean {
  const index = stores.findIndex((item) => item.id === storeId);
  if (index === -1) return false;
  stores.splice(index, 1);
  for (let i = products.length - 1; i >= 0; i -= 1) {
    if (products[i].storeId === storeId) {
      products.splice(i, 1);
    }
  }
  for (let i = rules.length - 1; i >= 0; i -= 1) {
    if (rules[i].storeId === storeId) {
      rules.splice(i, 1);
    }
  }
  return true;
}

function getProductsForStore(storeId: string): Product[] {
  return products.filter((item) => item.storeId === storeId);
}

function importMockProducts(storeId: string, count = 20): Product[] {
  const storeProducts = getProductsForStore(storeId);
  const records: Product[] = [];

  for (let i = 0; i < count; i += 1) {
    const title = sampleTitles[i % sampleTitles.length];
    const sku = `SKU-${Math.floor(Math.random() * 90000 + 10000)}`;
    const amazonPrice = Number((Math.random() * 80 + 20).toFixed(2));
    const product: Product = {
      id: nextId("product"),
      storeId,
      title: `${title} ${storeProducts.length + i + 1}`,
      sku,
      onbuyPrice: Number((amazonPrice * 1.15 + 2).toFixed(2)),
      amazonAsin: `B0${Math.floor(Math.random() * 90000000 + 10000000)}`,
      amazonPrice,
      mappedStatus: Math.random() > 0.2 ? "mapped" : "unmapped",
    };
    records.push(product);
    products.push(product);
  }

  return records;
}

function updateProductAsin(productId: string, amazonAsin: string): Product | undefined {
  const product = products.find((item) => item.id === productId);
  if (!product) return undefined;
  product.amazonAsin = amazonAsin;
  product.mappedStatus = amazonAsin.trim() === "" ? "unmapped" : "mapped";
  return product;
}

function getStoreById(storeId: string): Store | undefined {
  return stores.find((item) => item.id === storeId);
}

export { getStoresForUser, createStore, updateStore, deleteStore, getProductsForStore, importMockProducts, updateProductAsin, getStoreById };
