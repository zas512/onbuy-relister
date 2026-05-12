import { products, stores, logs, userId } from "@/services/mock-db";
import type { Store, Product } from "@/types";

function getSummary() {
  const ownedStores = stores.filter((store) => store.userId === userId);
  const ownedStoreIds = ownedStores.map((store) => store.id);
  return {
    storeCount: ownedStores.length,
    productCount: products.filter((product) => ownedStoreIds.includes(product.storeId)).length,
    ruleCount: logs.length,
    logCount: logs.length,
    latestLog: logs[0],
  };
}

function getAvailableStores(): Store[] {
  return stores.filter((store) => store.userId === userId);
}

export { getSummary, getAvailableStores };
