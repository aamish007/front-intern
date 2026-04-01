import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, ArrowRight, Truck, Check, Zap, IndianRupee } from "lucide-react";
import type { Order } from "@/data/orders";
import { COURIERS, type Courier } from "@/data/shipments";
import { toast } from "@/hooks/use-toast";

interface Props {
  order: Order | null;
  open: boolean;
  onClose: () => void;
  onCreated: () => void;
}

const STEPS = ["Customer Details", "Product Summary", "Package Details", "Courier", "Review"] as const;
const WAREHOUSES = ["Mumbai – Andheri", "Delhi – Okhla", "Bangalore – Whitefield", "Kolkata – Salt Lake"];

export function CreateShipmentModal({ order, open, onClose, onCreated }: Props) {
  const [step, setStep] = useState(0);
  const [weight, setWeight] = useState(order?.weight?.toString() || "");
  const [length, setLength] = useState("20");
  const [width, setWidth] = useState("15");
  const [height, setHeight] = useState("10");
  const [warehouse, setWarehouse] = useState(WAREHOUSES[0]);
  const [selectedCourier, setSelectedCourier] = useState<Courier>(COURIERS[0]);

  const handleOpenChange = (v: boolean) => {
    if (!v) { setStep(0); onClose(); }
  };

  if (!order) return null;

  const isLast = step === STEPS.length - 1;
  const next = () => { if (!isLast) setStep(step + 1); };
  const prev = () => { if (step > 0) setStep(step - 1); };

  const handleCreate = () => {
    toast({ title: "Shipment Created", description: `${order.id} assigned to ${selectedCourier.name} (${selectedCourier.eta}-day delivery).` });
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
                  i <= step ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                }`}>
                  {i < step ? <Check className="h-3 w-3" /> : i + 1}
                </div>
                <span className={`text-[10px] hidden sm:inline ${i === step ? "font-medium text-foreground" : "text-muted-foreground"}`}>{s}</span>
                {i < STEPS.length - 1 && <div className="w-3 h-px bg-border mx-0.5" />}
              </div>
            ))}
          </div>
        </DialogHeader>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {step === 0 && <CustomerStep order={order} />}
          {step === 1 && <ProductStep order={order} />}
          {step === 2 && (
            <PackageStep weight={weight} setWeight={setWeight} length={length} setLength={setLength} width={width} setWidth={setWidth} height={height} setHeight={setHeight} warehouse={warehouse} setWarehouse={setWarehouse} />
          )}
          {step === 3 && <CourierStep selected={selectedCourier} onSelect={setSelectedCourier} />}
          {step === 4 && <ReviewStep order={order} weight={weight} length={length} width={width} height={height} warehouse={warehouse} courier={selectedCourier} />}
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

/* ── Sub-components ── */

function CustomerStep({ order }: { order: Order }) {
  return (
    <div className="space-y-3">
      <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">Customer Details</p>
      <div className="grid grid-cols-2 gap-3">
        <div><Label className="text-xs">Name</Label><Input className="h-8 text-xs mt-1" value={order.customerName} readOnly /></div>
        <div><Label className="text-xs">Phone</Label><Input className="h-8 text-xs mt-1" value={order.phone} readOnly /></div>
      </div>
      <div><Label className="text-xs">Address</Label><Input className="h-8 text-xs mt-1" value={order.address} readOnly /></div>
      <div className="grid grid-cols-2 gap-3">
        <div><Label className="text-xs">City</Label><Input className="h-8 text-xs mt-1" value={order.city} readOnly /></div>
        <div><Label className="text-xs">Pincode</Label><Input className="h-8 text-xs mt-1" value={order.pincode} readOnly /></div>
      </div>
    </div>
  );
}

function ProductStep({ order }: { order: Order }) {
  return (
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
  );
}

function PackageStep({ weight, setWeight, length, setLength, width, setWidth, height, setHeight, warehouse, setWarehouse }: {
  weight: string; setWeight: (v: string) => void;
  length: string; setLength: (v: string) => void;
  width: string; setWidth: (v: string) => void;
  height: string; setHeight: (v: string) => void;
  warehouse: string; setWarehouse: (v: string) => void;
}) {
  return (
    <div className="space-y-3">
      <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">Package Details</p>
      <div className="grid grid-cols-2 gap-3">
        <div><Label className="text-xs">Dead Weight (kg)</Label><Input className="h-8 text-xs mt-1" type="number" value={weight} onChange={(e) => setWeight(e.target.value)} /></div>
        <div><Label className="text-xs">Length (cm)</Label><Input className="h-8 text-xs mt-1" type="number" value={length} onChange={(e) => setLength(e.target.value)} /></div>
        <div><Label className="text-xs">Width (cm)</Label><Input className="h-8 text-xs mt-1" type="number" value={width} onChange={(e) => setWidth(e.target.value)} /></div>
        <div><Label className="text-xs">Height (cm)</Label><Input className="h-8 text-xs mt-1" type="number" value={height} onChange={(e) => setHeight(e.target.value)} /></div>
      </div>
      <Separator />
      <div>
        <Label className="text-xs">Pickup Warehouse</Label>
        <Select value={warehouse} onValueChange={setWarehouse}>
          <SelectTrigger className="h-8 text-xs mt-1"><SelectValue /></SelectTrigger>
          <SelectContent>
            {WAREHOUSES.map((w) => (<SelectItem key={w} value={w} className="text-xs">{w}</SelectItem>))}
          </SelectContent>
        </Select>
      </div>
      <div className="rounded-md bg-muted/50 px-3 py-2">
        <div className="flex justify-between">
          <span className="text-[10px] text-muted-foreground">Volumetric Weight</span>
          <span className="text-[10px] font-medium">{((parseFloat(length) * parseFloat(width) * parseFloat(height)) / 5000).toFixed(2)} kg</span>
        </div>
      </div>
    </div>
  );
}

function CourierStep({ selected, onSelect }: { selected: Courier; onSelect: (c: Courier) => void }) {
  return (
    <div className="space-y-3">
      <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">Select Courier</p>
      <div className="space-y-2">
        {COURIERS.map((c) => {
          const isActive = selected.id === c.id;
          return (
            <button
              key={c.id}
              type="button"
              onClick={() => onSelect(c)}
              className={`w-full rounded-lg border px-3 py-2.5 text-left transition-colors ${
                isActive ? "border-primary bg-primary/5 ring-1 ring-primary" : "border-border hover:border-muted-foreground/40"
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Truck className="h-4 w-4 text-muted-foreground" />
                  <span className="text-xs font-medium">{c.name}</span>
                  {c.recommended && (
                    <Badge className="text-[9px] px-1 py-0 bg-primary/10 text-primary border-primary/20 hover:bg-primary/10">
                      <Zap className="h-2.5 w-2.5 mr-0.5" /> Recommended
                    </Badge>
                  )}
                  {c.cheapest && (
                    <Badge className="text-[9px] px-1 py-0 bg-green-100 text-green-700 border-green-200 dark:bg-green-900/30 dark:text-green-300 dark:border-green-800 hover:bg-green-100">
                      <IndianRupee className="h-2.5 w-2.5 mr-0.5" /> Cheapest
                    </Badge>
                  )}
                </div>
                <div className={`h-4 w-4 rounded-full border-2 flex items-center justify-center ${
                  isActive ? "border-primary" : "border-muted-foreground/30"
                }`}>
                  {isActive && <div className="h-2 w-2 rounded-full bg-primary" />}
                </div>
              </div>
              <div className="flex items-center gap-4 mt-1.5 ml-6">
                <span className="text-[10px] text-muted-foreground">ETA: {c.eta} days</span>
                <span className="text-[10px] font-semibold">₹{c.price}</span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function ReviewStep({ order, weight, length, width, height, warehouse, courier }: {
  order: Order; weight: string; length: string; width: string; height: string; warehouse: string; courier: Courier;
}) {
  return (
    <div className="space-y-3">
      <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">Review</p>
      <div className="space-y-2 text-xs">
        <Row label="Order" value={order.id} mono />
        <Row label="Customer" value={order.customerName} />
        <Row label="Destination" value={`${order.city}, ${order.pincode}`} />
        <Separator />
        <Row label="SKU" value={order.sku} mono />
        <Row label="Dead Weight" value={`${weight} kg`} />
        <Row label="Dimensions" value={`${length}×${width}×${height} cm`} />
        <Row label="Warehouse" value={warehouse} />
        <Separator />
        <Row label="Courier" value={`${courier.name} · ${courier.eta}d · ₹${courier.price}`} />
        <Row label="Payment" value={order.paymentType} />
        <div className="flex justify-between py-1">
          <span className="text-muted-foreground">Value</span>
          <span className="font-semibold">₹{order.orderValue.toLocaleString("en-IN")}</span>
        </div>
      </div>
    </div>
  );
}

function Row({ label, value, mono }: { label: string; value: string; mono?: boolean }) {
  return (
    <div className="flex justify-between py-1">
      <span className="text-muted-foreground">{label}</span>
      <span className={mono ? "font-mono font-medium" : ""}>{value}</span>
    </div>
  );
}
