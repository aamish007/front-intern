import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Skeleton } from "@/components/ui/skeleton";
import { MoreHorizontal, MapPin, FileDown } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { format } from "date-fns";
import type { Shipment, ShipmentStatus, PickupStatus } from "@/data/shipments";
import { toast } from "@/hooks/use-toast";

interface Props {
  shipments: Shipment[];
  isLoading: boolean;
  error: string | null;
  onRetry: () => void;
}

const statusColor: Record<ShipmentStatus, string> = {
  "Booked": "bg-muted text-muted-foreground",
  "Picked Up": "bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300",
  "In Transit": "bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300",
  "Out for Delivery": "bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300",
  "Delivered": "bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300",
  "RTO": "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300",
};

const pickupColor: Record<PickupStatus, string> = {
  "Scheduled": "bg-muted text-muted-foreground",
  "Picked Up": "bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300",
  "Failed": "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300",
};

export function ShipmentsTable({ shipments, isLoading, error, onRetry }: Props) {
  if (error) {
    return (
      <Alert variant="destructive" className="my-4">
        <AlertDescription className="flex items-center justify-between">
          {error}
          <Button variant="outline" size="sm" className="h-7 text-xs" onClick={onRetry}>Retry</Button>
        </AlertDescription>
      </Alert>
    );
  }

  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow className="bg-muted/50">
            <TableHead className="h-9 px-3 text-xs">Order ID</TableHead>
            <TableHead className="h-9 px-3 text-xs">AWB Number</TableHead>
            <TableHead className="h-9 px-3 text-xs">Courier</TableHead>
            <TableHead className="h-9 px-3 text-xs">Status</TableHead>
            <TableHead className="h-9 px-3 text-xs">Pickup</TableHead>
            <TableHead className="h-9 px-3 text-xs">Created At</TableHead>
            <TableHead className="h-9 px-3 text-xs w-[60px]"></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {isLoading ? (
            Array.from({ length: 8 }).map((_, i) => (
              <TableRow key={i}>
                {Array.from({ length: 7 }).map((_, j) => (
                  <TableCell key={j} className="px-3 py-2">
                    <Skeleton className="h-4 w-full" />
                  </TableCell>
                ))}
              </TableRow>
            ))
          ) : shipments.length === 0 ? (
            <TableRow>
              <TableCell colSpan={7} className="h-32 text-center text-sm text-muted-foreground">
                No shipments found. Adjust filters or create a new shipment.
              </TableCell>
            </TableRow>
          ) : (
            shipments.map((s) => (
              <TableRow key={s.id} className="group">
                <TableCell className="px-3 py-2 text-xs font-mono">{s.orderId}</TableCell>
                <TableCell className="px-3 py-2 text-xs font-mono">{s.awb}</TableCell>
                <TableCell className="px-3 py-2 text-xs">{s.courier}</TableCell>
                <TableCell className="px-3 py-2">
                  <Badge variant="secondary" className={`text-[10px] px-1.5 py-0 font-medium ${statusColor[s.status]}`}>{s.status}</Badge>
                </TableCell>
                <TableCell className="px-3 py-2">
                  <Badge variant="secondary" className={`text-[10px] px-1.5 py-0 font-medium ${pickupColor[s.pickupStatus]}`}>{s.pickupStatus}</Badge>
                </TableCell>
                <TableCell className="px-3 py-2 text-xs text-muted-foreground">{format(new Date(s.createdAt), "dd MMM, hh:mm a")}</TableCell>
                <TableCell className="px-3 py-2">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-7 w-7 opacity-0 group-hover:opacity-100 transition-opacity">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="text-xs">
                      <DropdownMenuItem className="text-xs" onClick={() => toast({ title: "Tracking", description: `Tracking ${s.awb} — feature coming soon.` })}>
                        <MapPin className="mr-2 h-3.5 w-3.5" /> Track
                      </DropdownMenuItem>
                      <DropdownMenuItem className="text-xs" onClick={() => toast({ title: "Download", description: `Label for ${s.awb} — feature coming soon.` })}>
                        <FileDown className="mr-2 h-3.5 w-3.5" /> Download Label
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
}
