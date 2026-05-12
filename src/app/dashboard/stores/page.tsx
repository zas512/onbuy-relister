import { Button } from "@/components/ui/button";
import { SubmitButton } from "@/components/ui/submit-button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { getStoresForUser, createStore, updateStore, deleteStore } from "@/services/onbuy-service";
import { Store } from "@/types";

async function createStoreAction(formData: FormData) {
  "use server";
  const name = formData.get("name")?.toString() || "";
  const apiKey = formData.get("apiKey")?.toString() || "";
  const apiSecret = formData.get("apiSecret")?.toString() || "";
  const status = (formData.get("status")?.toString() || "pending") as Store["status"];
  createStore({ name, platform: "onbuy", apiKey, apiSecret, status });
}

async function updateStoreAction(formData: FormData) {
  "use server";
  const id = formData.get("id")?.toString();
  if (!id) return;
  const name = formData.get("name")?.toString() || "";
  const apiKey = formData.get("apiKey")?.toString() || "";
  const apiSecret = formData.get("apiSecret")?.toString() || "";
  const status = (formData.get("status")?.toString() || "pending") as Store["status"];
  updateStore(id, { name, apiKey, apiSecret, status });
}

async function deleteStoreAction(formData: FormData) {
  "use server";
  const id = formData.get("id")?.toString();
  if (!id) return;
  deleteStore(id);
}

export default function StoresPage() {
  const stores = getStoresForUser("user-1");

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-muted-foreground">Stores</p>
          <h1 className="text-3xl font-semibold tracking-tight">Store management</h1>
          <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
            Add, update, and remove connected OnBuy stores for your account.
          </p>
        </div>
        <Sheet>
          <SheetTrigger asChild>
            <Button>Add store</Button>
          </SheetTrigger>
          <SheetContent>
            <SheetHeader>
              <SheetTitle>Add a new store</SheetTitle>
            </SheetHeader>
            <form action={createStoreAction} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Store name</Label>
                <Input id="name" name="name" placeholder="OnBuy Warehouse" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="apiKey">API key</Label>
                <Input id="apiKey" name="apiKey" placeholder="ak_..." required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="apiSecret">API secret</Label>
                <Input id="apiSecret" name="apiSecret" placeholder="sk_..." required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="status">Status</Label>
                <select id="status" name="status" className="flex h-11 w-full rounded-md border border-border bg-input px-3 text-sm text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring">
                  <option value="active">Active</option>
                  <option value="pending">Pending</option>
                  <option value="disabled">Disabled</option>
                </select>
              </div>
              <SubmitButton className="w-full">Save store</SubmitButton>
            </form>
          </SheetContent>
        </Sheet>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {stores.map((store) => (
          <Card key={store.id} className="rounded-3xl border-border p-6">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="text-xl font-semibold">{store.name}</h2>
                <p className="text-sm text-muted-foreground">Platform: {store.platform.toUpperCase()}</p>
              </div>
              <Badge variant={store.status === "active" ? "success" : store.status === "pending" ? "warning" : "danger"}>
                {store.status}
              </Badge>
            </div>
            <div className="mt-4 space-y-3 text-sm text-muted-foreground">
              <p>API key: {store.apiKey}</p>
              <p>API secret: {store.apiSecret}</p>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="outline" size="sm">Edit</Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Edit store</DialogTitle>
                    <DialogDescription>Update credentials or status for this store.</DialogDescription>
                  </DialogHeader>
                  <form action={updateStoreAction} className="space-y-4">
                    <input type="hidden" name="id" value={store.id} />
                    <div className="space-y-2">
                      <Label htmlFor={`name-${store.id}`}>Store name</Label>
                      <Input id={`name-${store.id}`} name="name" defaultValue={store.name} required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor={`apiKey-${store.id}`}>API key</Label>
                      <Input id={`apiKey-${store.id}`} name="apiKey" defaultValue={store.apiKey} required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor={`apiSecret-${store.id}`}>API secret</Label>
                      <Input id={`apiSecret-${store.id}`} name="apiSecret" defaultValue={store.apiSecret} required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor={`status-${store.id}`}>Status</Label>
                      <select id={`status-${store.id}`} name="status" defaultValue={store.status} className="flex h-11 w-full rounded-md border border-border bg-input px-3 text-sm text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring">
                        <option value="active">Active</option>
                        <option value="pending">Pending</option>
                        <option value="disabled">Disabled</option>
                      </select>
                    </div>
                    <SubmitButton className="w-full">Save changes</SubmitButton>
                  </form>
                </DialogContent>
              </Dialog>
              <form action={deleteStoreAction} className="inline-block">
                <input type="hidden" name="id" value={store.id} />
                <SubmitButton variant="destructive" size="sm">Delete</SubmitButton>
              </form>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
