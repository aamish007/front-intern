import { Button } from "@/components/ui/button";
import { Truck, X } from "lucide-react";

interface Props {
  count: number;
  onCreateShipment: () => void;
  onClear: () => void;
}

export function BulkActionBar({ count, onCreateShipment, onClear }: Props) {
  if (count === 0) return null;

  return (
    <div className="flex items-center justify-between rounded-md border bg-muted/50 px-3 py-2">
      <span className="text-xs font-medium">
        {count} order{count > 1 ? "s" : ""} selected
      </span>
      <div className="flex items-center gap-2">
        <Button size="sm" className="h-7 text-xs" onClick={onCreateShipment}>
          <Truck className="mr-1.5 h-3 w-3" />
          Create Shipment
        </Button>
        <Button variant="ghost" size="sm" className="h-7 text-xs" onClick={onClear}>
          <X className="mr-1 h-3 w-3" />
          Clear
        </Button>
      </div>
    </div>
  );
}
