import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import type { Order } from "@/data/orders";
import { format } from "date-fns";

interface Props {
  order: Order | null;
  open: boolean;
  onClose: () => void;
}

function Field({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex justify-between py-1.5">
      <span className="text-xs text-muted-foreground">{label}</span>
      <span className="text-xs font-medium text-right">{value}</span>
    </div>
  );
}

export function OrderDetailDrawer({ order, open, onClose }: Props) {
  if (!order) return null;

  return (
    <Sheet open={open} onOpenChange={(v) => !v && onClose()}>
      <SheetContent className="w-[380px] sm:max-w-[380px] p-0 flex flex-col">
        <SheetHeader className="px-4 pt-4 pb-3 border-b">
          <SheetTitle className="text-sm font-semibold font-mono">{order.id}</SheetTitle>
        </SheetHeader>
        <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3">
          <div>
            <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold mb-1">Customer</p>
            <Field label="Name" value={order.customerName} />
            <Field label="Phone" value={order.phone} />
            <Field label="City" value={order.city} />
            <Field label="Address" value={order.address} />
            <Field label="Pincode" value={order.pincode} />
          </div>
          <Separator />
          <div>
            <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold mb-1">Order Info</p>
            <Field label="Payment" value={order.paymentType} />
            <Field label="Value" value={`₹${order.orderValue.toLocaleString("en-IN")}`} />
            <Field label="SKU" value={<span className="font-mono">{order.sku}</span>} />
            <Field label="Weight" value={`${order.weight} kg`} />
            <Field label="Status" value={<Badge variant="outline" className="text-[10px] px-1.5 py-0">{order.status}</Badge>} />
            <Field label="Created" value={format(new Date(order.createdAt), "dd MMM yyyy, HH:mm")} />
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
