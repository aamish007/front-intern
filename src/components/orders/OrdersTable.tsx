import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Skeleton } from "@/components/ui/skeleton";
import { MoreHorizontal, Eye, Truck, XCircle, PackageOpen } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import type { Order, OrderStatus } from "@/data/orders";
import { format } from "date-fns";

const statusVariant: Record<OrderStatus, string> = {
  Pending: "bg-yellow-500/15 text-yellow-700 dark:text-yellow-400 border-yellow-500/30",
  Confirmed: "bg-blue-500/15 text-blue-700 dark:text-blue-400 border-blue-500/30",
  Shipped: "bg-purple-500/15 text-purple-700 dark:text-purple-400 border-purple-500/30",
  Delivered: "bg-green-500/15 text-green-700 dark:text-green-400 border-green-500/30",
  Cancelled: "bg-red-500/15 text-red-700 dark:text-red-400 border-red-500/30",
  RTO: "bg-orange-500/15 text-orange-700 dark:text-orange-400 border-orange-500/30",
};

interface Props {
  orders: Order[];
  isLoading: boolean;
  error: string | null;
  onRetry: () => void;
  selectedIds: Set<string>;
  onSelectChange: (ids: Set<string>) => void;
  onRowClick: (order: Order) => void;
  onCreateShipment?: (order: Order) => void;
}

export function OrdersTable({ orders, isLoading, error, onRetry, selectedIds, onSelectChange, onRowClick, onCreateShipment }: Props) {
  const allSelected = orders.length > 0 && selectedIds.size === orders.length;

  const toggleAll = () => {
    onSelectChange(allSelected ? new Set() : new Set(orders.map((o) => o.id)));
  };

  const toggleOne = (id: string) => {
    const next = new Set(selectedIds);
    next.has(id) ? next.delete(id) : next.add(id);
    onSelectChange(next);
  };

  if (error) {
    return (
      <Alert variant="destructive" className="mt-4">
        <AlertDescription className="flex items-center justify-between">
          {error}
          <Button variant="outline" size="sm" onClick={onRetry}>Retry</Button>
        </AlertDescription>
      </Alert>
    );
  }

  if (!isLoading && orders.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <PackageOpen className="h-10 w-10 text-muted-foreground/50 mb-3" />
        <p className="text-sm font-medium text-muted-foreground">No orders found</p>
        <p className="text-xs text-muted-foreground/70 mt-1">Try adjusting your filters</p>
      </div>
    );
  }

  return (
    <div className="relative w-full overflow-auto border rounded-md">
      <Table>
        <TableHeader className="sticky top-0 z-10 bg-muted/50">
          <TableRow className="hover:bg-transparent">
            <TableHead className="w-[40px] px-3">
              <Checkbox checked={allSelected} onCheckedChange={toggleAll} aria-label="Select all" />
            </TableHead>
            <TableHead className="text-xs font-semibold">Order ID</TableHead>
            <TableHead className="text-xs font-semibold">Customer</TableHead>
            <TableHead className="text-xs font-semibold">Phone</TableHead>
            <TableHead className="text-xs font-semibold">City</TableHead>
            <TableHead className="text-xs font-semibold">Payment</TableHead>
            <TableHead className="text-xs font-semibold text-right">Value</TableHead>
            <TableHead className="text-xs font-semibold">Status</TableHead>
            <TableHead className="text-xs font-semibold">Created</TableHead>
            <TableHead className="w-[40px]" />
          </TableRow>
        </TableHeader>
        <TableBody>
          {isLoading
            ? Array.from({ length: 8 }).map((_, i) => (
                <TableRow key={i} className="hover:bg-transparent">
                  <TableCell className="px-3"><Skeleton className="h-4 w-4" /></TableCell>
                  <TableCell><Skeleton className="h-4 w-20" /></TableCell>
                  <TableCell><Skeleton className="h-4 w-28" /></TableCell>
                  <TableCell><Skeleton className="h-4 w-24" /></TableCell>
                  <TableCell><Skeleton className="h-4 w-16" /></TableCell>
                  <TableCell><Skeleton className="h-4 w-14" /></TableCell>
                  <TableCell><Skeleton className="h-4 w-14 ml-auto" /></TableCell>
                  <TableCell><Skeleton className="h-5 w-16 rounded-full" /></TableCell>
                  <TableCell><Skeleton className="h-4 w-20" /></TableCell>
                  <TableCell><Skeleton className="h-4 w-4" /></TableCell>
                </TableRow>
              ))
            : orders.map((order) => (
                <TableRow
                  key={order.id}
                  data-state={selectedIds.has(order.id) ? "selected" : undefined}
                  className="cursor-pointer"
                  onClick={(e) => {
                    const target = e.target as HTMLElement;
                    if (target.closest("[role=checkbox]") || target.closest("[data-actions]")) return;
                    onRowClick(order);
                  }}
                >
                  <TableCell className="px-3" onClick={(e) => e.stopPropagation()}>
                    <Checkbox
                      checked={selectedIds.has(order.id)}
                      onCheckedChange={() => toggleOne(order.id)}
                      aria-label={`Select ${order.id}`}
                    />
                  </TableCell>
                  <TableCell className="font-mono text-xs">{order.id}</TableCell>
                  <TableCell className="text-xs">{order.customerName}</TableCell>
                  <TableCell className="text-xs text-muted-foreground">{order.phone}</TableCell>
                  <TableCell className="text-xs">{order.city}</TableCell>
                  <TableCell className="text-xs">{order.paymentType}</TableCell>
                  <TableCell className="text-xs text-right font-medium">₹{order.orderValue.toLocaleString("en-IN")}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className={`text-[10px] px-1.5 py-0 font-medium ${statusVariant[order.status]}`}>
                      {order.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-xs text-muted-foreground">{format(new Date(order.createdAt), "dd MMM, HH:mm")}</TableCell>
                  <TableCell data-actions>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-7 w-7">
                          <MoreHorizontal className="h-3.5 w-3.5" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="w-[160px]">
                        <DropdownMenuItem className="text-xs" onClick={() => onRowClick(order)}>
                          <Eye className="mr-2 h-3.5 w-3.5" /> View Details
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-xs" onClick={() => onCreateShipment?.(order)}>
                          <Truck className="mr-2 h-3.5 w-3.5" /> Create Shipment
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-xs text-destructive focus:text-destructive">
                          <XCircle className="mr-2 h-3.5 w-3.5" /> Cancel Order
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
        </TableBody>
      </Table>
    </div>
  );
}
