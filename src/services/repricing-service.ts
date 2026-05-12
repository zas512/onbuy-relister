import { products, rules, logs, nextId, stores, userId } from "@/services/mock-db";
import { randomizeAmazonPrice } from "@/services/amazon-service";
import type { Product, Rule, SyncLog } from "@/types";

function applyRepricingRule(product: Product, rule: Rule): number {
  if (!rule.enabled) {
    return product.onbuyPrice;
  }

  const targetPrice = product.amazonPrice + rule.shippingCost;
  const minimumMargin = targetPrice * (rule.minimumMarginPercent / 100);
  const desired = targetPrice + minimumMargin;
  const clamped = Math.min(Math.max(desired, rule.minimumPrice), rule.maximumPrice);
  return Number(clamped.toFixed(2));
}

function runSyncSimulation(): SyncLog[] {
  const newLogs: SyncLog[] = [];

  products.forEach((product) => {
    const store = stores.find((item) => item.id === product.storeId && item.userId === userId);
    if (!store) {
      return;
    }

    const storeRules = rules.filter((rule) => rule.storeId === store.id && rule.enabled);
    const oldPrice = product.onbuyPrice;
    const amazonPrice = randomizeAmazonPrice(product.amazonPrice);
    product.amazonPrice = amazonPrice;

    let newPrice = oldPrice;
    if (storeRules.length > 0) {
      newPrice = applyRepricingRule(product, storeRules[0]);
    } else {
      newPrice = Number(Math.max(1, amazonPrice * 1.05).toFixed(2));
    }

    product.onbuyPrice = newPrice;

    const status: SyncLog["status"] = newPrice !== oldPrice ? "updated" : "skipped";
    const log: SyncLog = {
      id: nextId("log"),
      productId: product.id,
      storeId: store.id,
      productTitle: product.title,
      oldPrice,
      newPrice,
      status,
      timestamp: new Date().toISOString(),
    };

    logs.unshift(log);
    newLogs.push(log);
  });

  return newLogs;
}

export { applyRepricingRule, runSyncSimulation };
