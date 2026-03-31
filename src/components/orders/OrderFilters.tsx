import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ORDER_STATUSES, PAYMENT_TYPES } from "@/data/orders";
import type { OrderFilters as Filters } from "@/hooks/use-orders";
import { Search, X } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Props {
  filters: Filters;
  onChange: (f: Filters) => void;
}

export function OrderFilters({ filters, onChange }: Props) {
  const hasFilters = filters.status !== "all" || filters.paymentType !== "all" || filters.search.trim() !== "";

  return (
    <div className="flex items-center gap-2">
      <Select value={filters.status} onValueChange={(v) => onChange({ ...filters, status: v as Filters["status"] })}>
        <SelectTrigger className="h-8 w-[140px] text-xs">
          <SelectValue placeholder="Status" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Statuses</SelectItem>
          {ORDER_STATUSES.map((s) => (
            <SelectItem key={s} value={s}>{s}</SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select value={filters.paymentType} onValueChange={(v) => onChange({ ...filters, paymentType: v as Filters["paymentType"] })}>
        <SelectTrigger className="h-8 w-[140px] text-xs">
          <SelectValue placeholder="Payment" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Payments</SelectItem>
          {PAYMENT_TYPES.map((p) => (
            <SelectItem key={p} value={p}>{p}</SelectItem>
          ))}
        </SelectContent>
      </Select>

      <div className="relative">
        <Search className="absolute left-2 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search orders..."
          value={filters.search}
          onChange={(e) => onChange({ ...filters, search: e.target.value })}
          className="h-8 w-[200px] pl-7 text-xs"
        />
      </div>

      {hasFilters && (
        <Button
          variant="ghost"
          size="sm"
          className="h-8 px-2 text-xs text-muted-foreground"
          onClick={() => onChange({ status: "all", paymentType: "all", search: "" })}
        >
          <X className="mr-1 h-3 w-3" />
          Clear
        </Button>
      )}
    </div>
  );
}
