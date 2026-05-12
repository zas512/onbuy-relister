import { logs, stores, userId } from "@/services/mock-db";
import type { SyncLog } from "@/types";

function getLogsForUser(): SyncLog[] {
  const userStoreIds = stores.filter((store) => store.userId === userId).map((store) => store.id);
  return logs.filter((log) => userStoreIds.includes(log.storeId));
}

export { getLogsForUser };
