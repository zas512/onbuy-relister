import { Button } from "@/components/ui/button";
import { SubmitButton } from "@/components/ui/submit-button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { getProductsForStore, getStoresForUser, importMockProducts, updateProductAsin } from "@/services/onbuy-service";
import { Store } from "@/types";

async function importProductsAction(formData: FormData) {
  "use server";
  const storeId = formData.get("storeId")?.toString();
  if (!storeId) return;
  importMockProducts(storeId, 20);
}

async function updateAsinAction(formData: FormData) {
  "use server";
  const productId = formData.get("productId")?.toString();
  const amazonAsin = formData.get("amazonAsin")?.toString() || "";
  if (!productId) return;
  updateProductAsin(productId, amazonAsin);
}

export default function ProductsPage({ searchParams }: { searchParams?: { store?: string } }) {
  const stores = getStoresForUser("user-1");
  const selectedStoreId = searchParams?.store || stores[0]?.id || "";
  const products = selectedStoreId ? getProductsForStore(selectedStoreId) : [];
  const selectedStore = stores.find((store) => store.id === selectedStoreId);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-muted-foreground">Products</p>
          <h1 className="text-3xl font-semibold tracking-tight">Product listings</h1>
          <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
            Select a store, import mock listings, and manage ASIN mappings for repriced products.
          </p>
        </div>
        <form action={importProductsAction} className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <input type="hidden" name="storeId" value={selectedStoreId} />
          <SubmitButton disabled={!selectedStoreId}>Import Mock Listings</SubmitButton>
        </form>
      </div>
      <Card className="rounded-3xl border-border p-6">
        <CardHeader>
          <CardTitle>Connected store</CardTitle>
          <CardDescription>Choose a store to see its mock product inventory.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <form method="get" className="grid gap-4 sm:grid-cols-[1fr_auto] items-end">
            <div className="space-y-2">
              <Label htmlFor="store">Store</Label>
              <select id="store" name="store" defaultValue={selectedStoreId} className="flex h-11 w-full rounded-md border border-border bg-input px-3 text-sm text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring">
                {stores.map((store) => (
                  <option key={store.id} value={store.id}>{store.name}</option>
                ))}
              </select>
            </div>
            <Button type="submit" variant="outline">View store</Button>
          </form>
          {selectedStore ? (
            <div className="rounded-3xl border border-border bg-muted/30 p-4">
              <p className="text-sm text-foreground">Currently selected: <span className="font-medium">{selectedStore.name}</span></p>
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">No store selected.</p>
          )}
        </CardContent>
      </Card>
      <div className="overflow-hidden rounded-3xl border border-border bg-card p-6">
        <div className="mb-4 flex items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold">Products</h2>
            <p className="text-sm text-muted-foreground">{products.length} listings imported for this store.</p>
          </div>
          {selectedStore && <Badge>{selectedStore.status}</Badge>}
        </div>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Title</TableHead>
              <TableHead>SKU</TableHead>
              <TableHead>OnBuy price</TableHead>
              <TableHead>Amazon ASIN</TableHead>
              <TableHead>Amazon price</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {products.map((product) => (
              <TableRow key={product.id}>
                <TableCell>{product.title}</TableCell>
                <TableCell>{product.sku}</TableCell>
                <TableCell>${product.onbuyPrice.toFixed(2)}</TableCell>
                <TableCell>
                  <form action={updateAsinAction} className="flex items-center gap-2">
                    <input type="hidden" name="productId" value={product.id} />
                    <Input name="amazonAsin" defaultValue={product.amazonAsin} className="w-full" />
                    <SubmitButton variant="outline" size="sm">Save</SubmitButton>
                  </form>
                </TableCell>
                <TableCell>${product.amazonPrice.toFixed(2)}</TableCell>
                <TableCell>
                  <Badge variant={product.mappedStatus === "mapped" ? "success" : "warning"}>{product.mappedStatus}</Badge>
                </TableCell>
                <TableCell>
                  <Button variant="ghost" size="sm">View</Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
