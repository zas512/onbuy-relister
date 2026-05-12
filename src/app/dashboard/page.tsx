import { Button } from "@/components/ui/button";
import { SubmitButton } from "@/components/ui/submit-button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getProductsForStore, getStoresForUser } from "@/services/onbuy-service";
import { getRulesForUser } from "@/services/rule-service";
import { getLogsForUser } from "@/services/log-service";
import { runSyncSimulation } from "@/services/repricing-service";
import { stores } from "@/services/mock-db";

async function runSyncAction(formData: FormData) {
  "use server";
  runSyncSimulation();
}

export default function DashboardPage() {
  const ownedStores = getStoresForUser("user-1");
  const storeCount = ownedStores.length;
  const productCount = ownedStores.reduce((total, store) => total + getProductsForStore(store.id).length, 0);
  const ruleCount = getRulesForUser().length;
  const logCount = getLogsForUser().length;
  const lastLog = logCount > 0 ? getLogsForUser()[0] : null;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-muted-foreground">Overview</p>
          <h1 className="text-3xl font-semibold tracking-tight">Dashboard</h1>
          <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
            Monitor stores, listings, repricing rules, and sync activity for your OnBuy marketplace.
          </p>
        </div>
        <form action={runSyncAction} className="shrink-0">
          <SubmitButton>Run Sync Simulation</SubmitButton>
        </form>
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <Card className="rounded-3xl border-border p-6">
          <CardHeader>
            <CardTitle>{storeCount}</CardTitle>
            <CardDescription>Connected stores</CardDescription>
          </CardHeader>
        </Card>
        <Card className="rounded-3xl border-border p-6">
          <CardHeader>
            <CardTitle>{productCount}</CardTitle>
            <CardDescription>Imported products</CardDescription>
          </CardHeader>
        </Card>
        <Card className="rounded-3xl border-border p-6">
          <CardHeader>
            <CardTitle>{ruleCount}</CardTitle>
            <CardDescription>Active rules</CardDescription>
          </CardHeader>
        </Card>
        <Card className="rounded-3xl border-border p-6">
          <CardHeader>
            <CardTitle>{logCount}</CardTitle>
            <CardDescription>Sync log entries</CardDescription>
          </CardHeader>
        </Card>
      </div>
      <Card className="rounded-3xl border-border p-6">
        <CardHeader>
          <CardTitle>Latest activity</CardTitle>
          <CardDescription>Recent reconciliation records from simulation runs.</CardDescription>
        </CardHeader>
        <CardContent>
          {lastLog ? (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-3">
                <Badge variant={lastLog.status === "updated" ? "success" : "warning"}>{lastLog.status}</Badge>
                <span className="text-sm text-muted-foreground">{new Date(lastLog.timestamp).toLocaleString()}</span>
              </div>
              <p className="text-base font-medium">{lastLog.productTitle}</p>
              <p className="text-sm text-muted-foreground">
                {stores.find((store) => store.id === lastLog.storeId)?.name || "Unknown store"} • {lastLog.oldPrice.toFixed(2)} → {lastLog.newPrice.toFixed(2)}
              </p>
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">No sync logs yet. Run the simulation to generate activity.</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
