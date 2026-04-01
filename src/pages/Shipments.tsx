import { useState } from "react";
import { useShipments, type ShipmentFilters as Filters } from "@/hooks/use-shipments";
import { ShipmentFilters } from "@/components/shipments/ShipmentFilters";
import { ShipmentsTable } from "@/components/shipments/ShipmentsTable";

export default function Shipments() {
  const [filters, setFilters] = useState<Filters>({ status: "all", courier: "all", search: "" });
  const { shipments, isLoading, error, retry } = useShipments(filters);

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-semibold">Shipments</h1>
          {!isLoading && (
            <p className="text-xs text-muted-foreground">{shipments.length} shipment{shipments.length !== 1 ? "s" : ""}</p>
          )}
        </div>
      </div>
      <ShipmentFilters filters={filters} onChange={setFilters} />
      <ShipmentsTable shipments={shipments} isLoading={isLoading} error={error} onRetry={retry} />
    </div>
  );
}
