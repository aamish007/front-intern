import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, ArrowRight, Truck, Check } from "lucide-react";
import type { Order } from "@/data/orders";

interface Props {
  order: Order | null;
  open: boolean;
  onClose: () => void;
  onCreated: () => void;
}

const STEPS = ["Customer Details", "Product Summary", "Package Details", "Review"] as const;
const WAREHOUSES = ["Mumbai – Andheri", "Delhi – Okhla", "Bangalore – Whitefield", "Kolkata – Salt Lake"];

export function CreateShipmentModal({ order, open, onClose, onCreated }: Props) {
  const [step, setStep] = useState(0);
  const [weight, setWeight] = useState(order?.weight?.toString() || "");
  const [length, setLength] = useState("20");
  const [width, setWidth] = useState("15");
  const [height, setHeight] = useState("10");
  const [warehouse, setWarehouse] = useState(WAREHOUSES[0]);

  // Reset on open
  const handleOpenChange = (v: boolean) => {
    if (!v) {
      setStep(0);
      onClose();
    }
  };

  if (!order) return null;

  const isLast = step === STEPS.length - 1;

  const next = () => { if (!isLast) setStep(step + 1); };
  const prev = () => { if (step > 0) setStep(step - 1); };

  const handleCreate = () => {
    onCreated();
    setStep(0);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-[480px] p-0 gap-0 flex flex-col max-h-[85vh]">
        <DialogHeader className="px-5 pt-4 pb-3 border-b">
          <DialogTitle className="text-sm font-semibold">Create Shipment</DialogTitle>
          <div className="flex items-center gap-1 mt-2">
            {STEPS.map((s, i) => (
              <div key={s} className="flex items-center gap-1">
                <div className={`flex items-center justify-center h-5 w-5 rounded-full text-[10px] font-semibold transition-colors ${
                  i < step ? "bg-primary text-primary-foreground" :
                  i === step ? "bg-primary text-primary-foreground" :
                  "bg-muted text-muted-foreground"
                }`}>
                  {i < step ? <Check className="h-3 w-3" /> : i + 1}
                </div>
                <span className={`text-[10px] ${i === step ? "font-medium text-foreground" : "text-muted-foreground"}`}>{s}</span>
                {i < STEPS.length - 1 && <div className="w-4 h-px bg-border mx-0.5" />}
              </div>
            ))}
          </div>
        </DialogHeader>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {step === 0 && (
            <div className="space-y-3">
              <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">Customer Details</p>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label className="text-xs">Name</Label>
                  <Input className="h-8 text-xs mt-1" value={order.customerName} readOnly />
                </div>
                <div>
                  <Label className="text-xs">Phone</Label>
                  <Input className="h-8 text-xs mt-1" value={order.phone} readOnly />
                </div>
              </div>
              <div>
                <Label className="text-xs">Address</Label>
                <Input className="h-8 text-xs mt-1" value={order.address} readOnly />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label className="text-xs">City</Label>
                  <Input className="h-8 text-xs mt-1" value={order.city} readOnly />
                </div>
                <div>
                  <Label className="text-xs">Pincode</Label>
                  <Input className="h-8 text-xs mt-1" value={order.pincode} readOnly />
                </div>
              </div>
            </div>
          )}

          {step === 1 && (
            <div className="space-y-3">
              <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">Product Summary</p>
              <div className="rounded-md border bg-muted/30 px-3 py-3">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-xs font-medium font-mono">{order.sku}</p>
                    <p className="text-[10px] text-muted-foreground mt-0.5">Qty: 1 · {order.weight} kg</p>
                  </div>
                  <p className="text-xs font-semibold">₹{order.orderValue.toLocaleString("en-IN")}</p>
                </div>
              </div>
              <Separator />
              <div className="flex justify-between">
                <span className="text-xs text-muted-foreground">Payment</span>
                <Badge variant="outline" className="text-[10px] px-1.5 py-0">{order.paymentType}</Badge>
              </div>
              {order.paymentType === "COD" && (
                <div className="flex justify-between">
                  <span className="text-xs text-muted-foreground">COD to collect</span>
                  <span className="text-xs font-semibold">₹{order.orderValue.toLocaleString("en-IN")}</span>
                </div>
              )}
            </div>
          )}

          {step === 2 && (
            <div className="space-y-3">
              <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">Package Details</p>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label className="text-xs">Dead Weight (kg)</Label>
                  <Input className="h-8 text-xs mt-1" type="number" value={weight} onChange={(e) => setWeight(e.target.value)} />
                </div>
                <div>
                  <Label className="text-xs">Length (cm)</Label>
                  <Input className="h-8 text-xs mt-1" type="number" value={length} onChange={(e) => setLength(e.target.value)} />
                </div>
                <div>
                  <Label className="text-xs">Width (cm)</Label>
                  <Input className="h-8 text-xs mt-1" type="number" value={width} onChange={(e) => setWidth(e.target.value)} />
                </div>
                <div>
                  <Label className="text-xs">Height (cm)</Label>
                  <Input className="h-8 text-xs mt-1" type="number" value={height} onChange={(e) => setHeight(e.target.value)} />
                </div>
              </div>
              <Separator />
              <div>
                <Label className="text-xs">Pickup Warehouse</Label>
                <Select value={warehouse} onValueChange={setWarehouse}>
                  <SelectTrigger className="h-8 text-xs mt-1">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {WAREHOUSES.map((w) => (
                      <SelectItem key={w} value={w} className="text-xs">{w}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="rounded-md bg-muted/50 px-3 py-2">
                <div className="flex justify-between">
                  <span className="text-[10px] text-muted-foreground">Volumetric Weight</span>
                  <span className="text-[10px] font-medium">
                    {((parseFloat(length) * parseFloat(width) * parseFloat(height)) / 5000).toFixed(2)} kg
                  </span>
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-3">
              <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">Review</p>
              <div className="space-y-2 text-xs">
                <div className="flex justify-between py-1"><span className="text-muted-foreground">Order</span><span className="font-mono font-medium">{order.id}</span></div>
                <div className="flex justify-between py-1"><span className="text-muted-foreground">Customer</span><span>{order.customerName}</span></div>
                <div className="flex justify-between py-1"><span className="text-muted-foreground">Destination</span><span>{order.city}, {order.pincode}</span></div>
                <Separator />
                <div className="flex justify-between py-1"><span className="text-muted-foreground">SKU</span><span className="font-mono">{order.sku}</span></div>
                <div className="flex justify-between py-1"><span className="text-muted-foreground">Dead Weight</span><span>{weight} kg</span></div>
                <div className="flex justify-between py-1"><span className="text-muted-foreground">Dimensions</span><span>{length}×{width}×{height} cm</span></div>
                <div className="flex justify-between py-1"><span className="text-muted-foreground">Warehouse</span><span>{warehouse}</span></div>
                <Separator />
                <div className="flex justify-between py-1"><span className="text-muted-foreground">Payment</span><Badge variant="outline" className="text-[10px] px-1.5 py-0">{order.paymentType}</Badge></div>
                <div className="flex justify-between py-1"><span className="text-muted-foreground">Value</span><span className="font-semibold">₹{order.orderValue.toLocaleString("en-IN")}</span></div>
              </div>
            </div>
          )}
        </div>

        <DialogFooter className="border-t px-5 py-3 flex-row justify-between sm:justify-between">
          <Button variant="outline" size="sm" className="h-8 text-xs" onClick={prev} disabled={step === 0}>
            <ArrowLeft className="mr-1 h-3 w-3" /> Back
          </Button>
          {isLast ? (
            <Button size="sm" className="h-8 text-xs" onClick={handleCreate}>
              <Truck className="mr-1.5 h-3.5 w-3.5" /> Create Shipment
            </Button>
          ) : (
            <Button size="sm" className="h-8 text-xs" onClick={next}>
              Next <ArrowRight className="ml-1 h-3 w-3" />
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
