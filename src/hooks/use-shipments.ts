import { useState, useEffect, useMemo } from "react";
import { mockShipments, type Shipment, type ShipmentStatus } from "@/data/shipments";

export interface ShipmentFilters {
  status: ShipmentStatus | "all";
  courier: string | "all";
  search: string;
}

export function useShipments(filters: ShipmentFilters) {
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<Shipment[]>([]);

  useEffect(() => {
    setIsLoading(true);
    setError(null);
    const timer = setTimeout(() => {
      try {
        setData(mockShipments);
        setIsLoading(false);
      } catch {
        setError("Failed to load shipments.");
        setIsLoading(false);
      }
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  const shipments = useMemo(() => {
    let result = data;
    if (filters.status !== "all") {
      result = result.filter((s) => s.status === filters.status);
    }
    if (filters.courier !== "all") {
      result = result.filter((s) => s.courier === filters.courier);
    }
    if (filters.search.trim()) {
      const q = filters.search.toLowerCase();
      result = result.filter(
        (s) => s.awb.toLowerCase().includes(q) || s.orderId.toLowerCase().includes(q)
      );
    }
    return result;
  }, [data, filters]);

  return {
    shipments,
    isLoading,
    error,
    retry: () => {
      setIsLoading(true);
      setError(null);
      setTimeout(() => { setData(mockShipments); setIsLoading(false); }, 500);
    },
  };
}
