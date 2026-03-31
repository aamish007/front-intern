import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { Truck, XCircle, Package, CreditCard, MapPin, User } from "lucide-react";
import type { Order } from "@/data/orders";
import { format } from "date-fns";

interface Props {
  order: Order | null;
  open: boolean;
  onClose: () => void;
  onCreateShipment: (order: Order) => void;
}

function Field({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex justify-between py-1">
      <span className="text-xs text-muted-foreground">{label}</span>
      <span className="text-xs font-medium text-right max-w-[200px]">{value}</span>
    </div>
  );
}

function Section({ icon: Icon, title, children }: { icon: React.ElementType; title: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="flex items-center gap-1.5 mb-1.5">
        <Icon className="h-3.5 w-3.5 text-muted-foreground" />
        <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">{title}</p>
      </div>
      {children}
    </div>
  );
}

const statusColor: Record<string, string> = {
  Pending: "bg-yellow-500/15 text-yellow-700 dark:text-yellow-400 border-yellow-500/30",
  Confirmed: "bg-blue-500/15 text-blue-700 dark:text-blue-400 border-blue-500/30",
  Shipped: "bg-purple-500/15 text-purple-700 dark:text-purple-400 border-purple-500/30",
  Delivered: "bg-green-500/15 text-green-700 dark:text-green-400 border-green-500/30",
  Cancelled: "bg-red-500/15 text-red-700 dark:text-red-400 border-red-500/30",
  RTO: "bg-orange-500/15 text-orange-700 dark:text-orange-400 border-orange-500/30",
};

export function OrderDetailDrawer({ order, open, onClose, onCreateShipment }: Props) {
  if (!order) return null;

  const canShip = order.status === "Pending" || order.status === "Confirmed";
  const canCancel = order.status !== "Cancelled" && order.status !== "Delivered";

  return (
    <Sheet open={open} onOpenChange={(v) => !v && onClose()}>
      <SheetContent className="w-[400px] sm:max-w-[400px] p-0 flex flex-col">
        <SheetHeader className="px-4 pt-4 pb-3 border-b">
          <div className="flex items-center justify-between">
            <SheetTitle className="text-sm font-semibold font-mono">{order.id}</SheetTitle>
            <Badge variant="outline" className={`text-[10px] px-1.5 py-0 font-medium ${statusColor[order.status]}`}>
              {order.status}
            </Badge>
          </div>
          <p className="text-xs text-muted-foreground">{format(new Date(order.createdAt), "dd MMM yyyy, HH:mm")}</p>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto px-4 py-3 space-y-4">
          <Section icon={User} title="Customer Info">
            <Field label="Name" value={order.customerName} />
            <Field label="Phone" value={order.phone} />
            <Field label="Address" value={order.address} />
            <Field label="City" value={order.city} />
            <Field label="Pincode" value={order.pincode} />
          </Section>

          <Separator />

          <Section icon={Package} title="Products">
            <div className="rounded-md border bg-muted/30 px-3 py-2">
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-xs font-medium font-mono">{order.sku}</p>
                  <p className="text-[10px] text-muted-foreground mt-0.5">{order.weight} kg</p>
                </div>
                <p className="text-xs font-semibold">₹{order.orderValue.toLocaleString("en-IN")}</p>
              </div>
            </div>
          </Section>

          <Separator />

          <Section icon={CreditCard} title="Payment Info">
            <Field label="Payment Type" value={
              <Badge variant="outline" className="text-[10px] px-1.5 py-0">{order.paymentType}</Badge>
            } />
            <Field label="Order Value" value={`₹${order.orderValue.toLocaleString("en-IN")}`} />
            {order.paymentType === "COD" && (
              <Field label="COD Amount" value={`₹${order.orderValue.toLocaleString("en-IN")}`} />
            )}
          </Section>

          <Separator />

          <Section icon={MapPin} title="Shipment Info">
            {order.status === "Shipped" || order.status === "Delivered" || order.status === "RTO" ? (
              <>
                <Field label="AWB" value={<span className="font-mono">AWB{order.id.replace("ORD-", "")}</span>} />
                <Field label="Carrier" value="BlueDart" />
                <Field label="Status" value={order.status} />
              </>
            ) : (
              <p className="text-xs text-muted-foreground italic">No shipment created yet</p>
            )}
          </Section>
        </div>

        <div className="border-t px-4 py-3 flex items-center gap-2">
          {canShip && (
            <Button size="sm" className="h-8 text-xs flex-1" onClick={() => { onClose(); onCreateShipment(order); }}>
              <Truck className="mr-1.5 h-3.5 w-3.5" />
              Create Shipment
            </Button>
          )}
          {canCancel && (
            <Button variant="outline" size="sm" className="h-8 text-xs text-destructive hover:text-destructive">
              <XCircle className="mr-1.5 h-3.5 w-3.5" />
              Cancel
            </Button>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}
