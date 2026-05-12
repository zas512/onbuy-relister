export type StoreStatus = "active" | "disabled" | "pending";

export interface Store {
  id: string;
  userId: string;
  name: string;
  platform: "onbuy";
  apiKey: string;
  apiSecret: string;
  status: StoreStatus;
}

export interface Product {
  id: string;
  storeId: string;
  title: string;
  sku: string;
  onbuyPrice: number;
  amazonAsin: string;
  amazonPrice: number;
  mappedStatus: "mapped" | "unmapped";
}

export interface Rule {
  id: string;
  storeId: string;
  minimumMarginPercent: number;
  minimumPrice: number;
  maximumPrice: number;
  shippingCost: number;
  enabled: boolean;
}

export interface SyncLog {
  id: string;
  productId: string;
  storeId: string;
  productTitle: string;
  oldPrice: number;
  newPrice: number;
  status: "updated" | "skipped" | "error";
  timestamp: string;
}
