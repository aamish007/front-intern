import { useState, useCallback } from "react";
import { useOrders, type OrderFilters as Filters } from "@/hooks/use-orders";
import { OrderFilters } from "@/components/orders/OrderFilters";
import { OrdersTable } from "@/components/orders/OrdersTable";
import { BulkActionBar } from "@/components/orders/BulkActionBar";
import { OrderDetailDrawer } from "@/components/orders/OrderDetailDrawer";
import type { Order } from "@/data/orders";
import { toast } from "@/hooks/use-toast";

export default function Orders() {
  const [filters, setFilters] = useState<Filters>({ status: "all", paymentType: "all", search: "" });
  const { orders, isLoading, error, retry } = useOrders(filters);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [drawerOrder, setDrawerOrder] = useState<Order | null>(null);

  const handleBulkShipment = useCallback(() => {
    toast({ title: "Shipment created", description: `${selectedIds.size} order(s) queued for shipment.` });
    setSelectedIds(new Set());
  }, [selectedIds]);

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-semibold">Orders</h1>
          {!isLoading && !error && (
            <p className="text-xs text-muted-foreground">{orders.length} order{orders.length !== 1 ? "s" : ""}</p>
          )}
        </div>
      </div>

      <div className="flex items-center justify-between gap-2 flex-wrap">
        <OrderFilters filters={filters} onChange={setFilters} />
      </div>

      <BulkActionBar count={selectedIds.size} onCreateShipment={handleBulkShipment} onClear={() => setSelectedIds(new Set())} />

      <OrdersTable
        orders={orders}
        isLoading={isLoading}
        error={error}
        onRetry={retry}
        selectedIds={selectedIds}
        onSelectChange={setSelectedIds}
        onRowClick={setDrawerOrder}
      />

      <OrderDetailDrawer order={drawerOrder} open={!!drawerOrder} onClose={() => setDrawerOrder(null)} />
    </div>
  );
}
