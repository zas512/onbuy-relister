import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { getLogsForUser } from "@/services/log-service";
import { stores } from "@/services/mock-db";

export default function LogsPage() {
  const logs = getLogsForUser();

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm uppercase tracking-[0.24em] text-muted-foreground">Logs</p>
        <h1 className="text-3xl font-semibold tracking-tight">Sync activity</h1>
        <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
          Review the outcome of mock repricing sync simulations and price updates.
        </p>
      </div>
      <Card className="rounded-3xl border-border p-6">
        <CardHeader>
          <CardTitle>Sync logs</CardTitle>
          <CardDescription>Latest product price changes and status updates from mock sync runs.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-hidden rounded-3xl border border-border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Product</TableHead>
                  <TableHead>Store</TableHead>
                  <TableHead>Old price</TableHead>
                  <TableHead>New price</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Timestamp</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {logs.length === 0 ? (
                  <TableRow>
                    <TableCell className="p-6 text-center text-sm text-muted-foreground" colSpan={6}>
                      No sync logs available yet.
                    </TableCell>
                  </TableRow>
                ) : (
                  logs.map((log) => (
                    <TableRow key={log.id}>
                      <TableCell>{log.productTitle}</TableCell>
                      <TableCell>{stores.find((store) => store.id === log.storeId)?.name || "Unknown"}</TableCell>
                      <TableCell>${log.oldPrice.toFixed(2)}</TableCell>
                      <TableCell>${log.newPrice.toFixed(2)}</TableCell>
                      <TableCell>
                        <Badge variant={log.status === "updated" ? "success" : log.status === "skipped" ? "warning" : "danger"}>
                          {log.status}
                        </Badge>
                      </TableCell>
                      <TableCell>{new Date(log.timestamp).toLocaleString()}</TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
