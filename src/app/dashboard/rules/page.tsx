import { Button } from "@/components/ui/button";
import { SubmitButton } from "@/components/ui/submit-button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { getStoresForUser } from "@/services/onbuy-service";
import { createRule, deleteRule, getRulesForStore, updateRule } from "@/services/rule-service";
import type { Rule } from "@/types";

async function createRuleAction(formData: FormData) {
  "use server";
  const storeId = formData.get("storeId")?.toString();
  if (!storeId) return;
  const minimumMarginPercent = Number(formData.get("minimumMarginPercent") || 0);
  const minimumPrice = Number(formData.get("minimumPrice") || 0);
  const maximumPrice = Number(formData.get("maximumPrice") || 0);
  const shippingCost = Number(formData.get("shippingCost") || 0);
  const enabled = formData.get("enabled") === "on";
  createRule(storeId, { minimumMarginPercent, minimumPrice, maximumPrice, shippingCost, enabled });
}

async function updateRuleAction(formData: FormData) {
  "use server";
  const id = formData.get("id")?.toString();
  if (!id) return;
  const minimumMarginPercent = Number(formData.get("minimumMarginPercent") || 0);
  const minimumPrice = Number(formData.get("minimumPrice") || 0);
  const maximumPrice = Number(formData.get("maximumPrice") || 0);
  const shippingCost = Number(formData.get("shippingCost") || 0);
  const enabled = formData.get("enabled") === "on";
  updateRule(id, { minimumMarginPercent, minimumPrice, maximumPrice, shippingCost, enabled });
}

async function deleteRuleAction(formData: FormData) {
  "use server";
  const id = formData.get("id")?.toString();
  if (!id) return;
  deleteRule(id);
}

export default function RulesPage({ searchParams }: { searchParams?: { store?: string } }) {
  const stores = getStoresForUser("user-1");
  const selectedStoreId = searchParams?.store || stores[0]?.id || "";
  const rules = selectedStoreId ? getRulesForStore(selectedStoreId) : [];
  const selectedStore = stores.find((store) => store.id === selectedStoreId);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-muted-foreground">Rules</p>
          <h1 className="text-3xl font-semibold tracking-tight">Repricing rules</h1>
          <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
            Configure per-store repricing constraints that drive mock price recalculation.
          </p>
        </div>
        <Sheet>
          <SheetTrigger asChild>
            <Button>Add rule</Button>
          </SheetTrigger>
          <SheetContent>
            <SheetHeader>
              <SheetTitle>Add a new rule</SheetTitle>
            </SheetHeader>
            <form action={createRuleAction} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="storeId">Store</Label>
                <select id="storeId" name="storeId" defaultValue={selectedStoreId} className="flex h-11 w-full rounded-md border border-border bg-input px-3 text-sm text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring">
                  {stores.map((store) => (
                    <option key={store.id} value={store.id}>{store.name}</option>
                  ))}
                </select>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="minimumMarginPercent">Min margin %</Label>
                  <Input id="minimumMarginPercent" name="minimumMarginPercent" type="number" defaultValue={15} min={0} required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="shippingCost">Shipping cost</Label>
                  <Input id="shippingCost" name="shippingCost" type="number" step="0.01" defaultValue={4.5} min={0} required />
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="minimumPrice">Minimum price</Label>
                  <Input id="minimumPrice" name="minimumPrice" type="number" step="0.01" defaultValue={10} min={0} required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="maximumPrice">Maximum price</Label>
                  <Input id="maximumPrice" name="maximumPrice" type="number" step="0.01" defaultValue={120} min={0} required />
                </div>
              </div>
              <div className="flex items-center gap-3">
                <input id="enabled" name="enabled" type="checkbox" defaultChecked className="h-4 w-4 rounded border-border text-primary focus:ring-ring" />
                <Label htmlFor="enabled" className="mb-0">Enabled</Label>
              </div>
              <Button type="submit" className="w-full">Save rule</Button>
            </form>
          </SheetContent>
        </Sheet>
      </div>
      <Card className="rounded-3xl border-border p-6">
        <CardHeader>
          <CardTitle>Store rules</CardTitle>
          <CardDescription>
            Showing rules for <span className="font-medium">{selectedStore?.name || "No store selected"}</span>.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="mb-4 grid gap-4 sm:grid-cols-[1fr_auto]">
            <form method="get" className="flex flex-col gap-3 sm:flex-row sm:items-end">
              <div className="space-y-2">
                <Label htmlFor="store">Store</Label>
                <select id="store" name="store" defaultValue={selectedStoreId} className="flex h-11 w-full rounded-md border border-border bg-input px-3 text-sm text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring">
                  {stores.map((store) => (
                    <option key={store.id} value={store.id}>{store.name}</option>
                  ))}
                </select>
              </div>
              <SubmitButton>Switch store</SubmitButton>
            </form>
          </div>
          <div className="overflow-hidden rounded-3xl border border-border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Margin %</TableHead>
                  <TableHead>Min price</TableHead>
                  <TableHead>Max price</TableHead>
                  <TableHead>Shipping</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {rules.map((rule) => (
                  <TableRow key={rule.id}>
                    <TableCell>{rule.minimumMarginPercent}%</TableCell>
                    <TableCell>${rule.minimumPrice.toFixed(2)}</TableCell>
                    <TableCell>${rule.maximumPrice.toFixed(2)}</TableCell>
                    <TableCell>${rule.shippingCost.toFixed(2)}</TableCell>
                    <TableCell>
                      <Badge variant={rule.enabled ? "success" : "warning"}>{rule.enabled ? "Enabled" : "Disabled"}</Badge>
                    </TableCell>
                    <TableCell className="space-x-2">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button variant="outline" size="sm">Edit</Button>
                        </DialogTrigger>
                        <DialogContent>
                          <DialogHeader>
                            <DialogTitle>Edit rule</DialogTitle>
                            <DialogDescription>Update constraints for this rule.</DialogDescription>
                          </DialogHeader>
                          <form action={updateRuleAction} className="space-y-4">
                            <input type="hidden" name="id" value={rule.id} />
                            <div className="grid gap-4 sm:grid-cols-2">
                              <div className="space-y-2">
                                <Label htmlFor={`minimumMarginPercent-${rule.id}`}>Min margin %</Label>
                                <Input id={`minimumMarginPercent-${rule.id}`} name="minimumMarginPercent" type="number" defaultValue={rule.minimumMarginPercent} min={0} required />
                              </div>
                              <div className="space-y-2">
                                <Label htmlFor={`shippingCost-${rule.id}`}>Shipping cost</Label>
                                <Input id={`shippingCost-${rule.id}`} name="shippingCost" type="number" step="0.01" defaultValue={rule.shippingCost} min={0} required />
                              </div>
                            </div>
                            <div className="grid gap-4 sm:grid-cols-2">
                              <div className="space-y-2">
                                <Label htmlFor={`minimumPrice-${rule.id}`}>Minimum price</Label>
                                <Input id={`minimumPrice-${rule.id}`} name="minimumPrice" type="number" step="0.01" defaultValue={rule.minimumPrice} min={0} required />
                              </div>
                              <div className="space-y-2">
                                <Label htmlFor={`maximumPrice-${rule.id}`}>Maximum price</Label>
                                <Input id={`maximumPrice-${rule.id}`} name="maximumPrice" type="number" step="0.01" defaultValue={rule.maximumPrice} min={0} required />
                              </div>
                            </div>
                            <div className="flex items-center gap-3">
                              <input id={`enabled-${rule.id}`} name="enabled" type="checkbox" defaultChecked={rule.enabled} className="h-4 w-4 rounded border-border text-primary focus:ring-ring" />
                              <Label htmlFor={`enabled-${rule.id}`} className="mb-0">Enabled</Label>
                            </div>
                            <SubmitButton className="w-full">Save rule</SubmitButton>
                          </form>
                        </DialogContent>
                      </Dialog>
                      <form action={deleteRuleAction} className="inline-block">
                        <input type="hidden" name="id" value={rule.id} />
                        <SubmitButton variant="destructive" size="sm">Delete</SubmitButton>
                      </form>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
