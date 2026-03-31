import { useState, useEffect, useMemo } from "react";
import { mockOrders, type Order, type OrderStatus, type PaymentType } from "@/data/orders";

export interface OrderFilters {
  status: OrderStatus | "all";
  paymentType: PaymentType | "all";
  search: string;
}

export function useOrders(filters: OrderFilters) {
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<Order[]>([]);

  useEffect(() => {
    setIsLoading(true);
    setError(null);
    const timer = setTimeout(() => {
      try {
        setData(mockOrders);
        setIsLoading(false);
      } catch {
        setError("Failed to load orders.");
        setIsLoading(false);
      }
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  const orders = useMemo(() => {
    let result = data;
    if (filters.status !== "all") {
      result = result.filter((o) => o.status === filters.status);
    }
    if (filters.paymentType !== "all") {
      result = result.filter((o) => o.paymentType === filters.paymentType);
    }
    if (filters.search.trim()) {
      const q = filters.search.toLowerCase();
      result = result.filter(
        (o) =>
          o.id.toLowerCase().includes(q) ||
          o.customerName.toLowerCase().includes(q) ||
          o.city.toLowerCase().includes(q)
      );
    }
    return result;
  }, [data, filters]);

  return { orders, isLoading, error, retry: () => { setIsLoading(true); setError(null); setTimeout(() => { setData(mockOrders); setIsLoading(false); }, 500); } };
}
