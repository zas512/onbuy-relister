import type { Product, Rule, Store, SyncLog } from "@/types";

const userId = "user-1";

const stores: Store[] = [
  {
    id: "store-1",
    userId,
    name: "East Coast OnBuy",
    platform: "onbuy",
    apiKey: "ak_123456789",
    apiSecret: "sk_abcdef123456",
    status: "active",
  },
  {
    id: "store-2",
    userId,
    name: "Prime Repricer Shop",
    platform: "onbuy",
    apiKey: "ak_987654321",
    apiSecret: "sk_zxy987654",
    status: "pending",
  },
];

const products: Product[] = [];
const rules: Rule[] = [
  {
    id: "rule-1",
    storeId: "store-1",
    minimumMarginPercent: 15,
    minimumPrice: 10,
    maximumPrice: 120,
    shippingCost: 4.5,
    enabled: true,
  },
];

const logs: SyncLog[] = [];

let idCounter = 100;

function nextId(prefix: string) {
  idCounter += 1;
  return `${prefix}-${idCounter}`;
}

export { userId, stores, products, rules, logs, nextId };
