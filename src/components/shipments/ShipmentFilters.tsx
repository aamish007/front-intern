import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { SHIPMENT_STATUSES, COURIER_NAMES } from "@/data/shipments";
import type { ShipmentFilters as Filters } from "@/hooks/use-shipments";
import { Search, X } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Props {
  filters: Filters;
  onChange: (f: Filters) => void;
}

export function ShipmentFilters({ filters, onChange }: Props) {
  const hasFilters = filters.status !== "all" || filters.courier !== "all" || filters.search.trim() !== "";

  return (
    <div className="flex items-center gap-2 flex-wrap">
      <Select value={filters.status} onValueChange={(v) => onChange({ ...filters, status: v as Filters["status"] })}>
        <SelectTrigger className="h-8 w-[140px] text-xs">
          <SelectValue placeholder="Status" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all" className="text-xs">All Statuses</SelectItem>
          {SHIPMENT_STATUSES.map((s) => (
            <SelectItem key={s} value={s} className="text-xs">{s}</SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select value={filters.courier} onValueChange={(v) => onChange({ ...filters, courier: v })}>
        <SelectTrigger className="h-8 w-[140px] text-xs">
          <SelectValue placeholder="Courier" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all" className="text-xs">All Couriers</SelectItem>
          {COURIER_NAMES.map((c) => (
            <SelectItem key={c} value={c} className="text-xs">{c}</SelectItem>
          ))}
        </SelectContent>
      </Select>

      <div className="relative">
        <Search className="absolute left-2 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
        <Input
          className="h-8 w-[200px] pl-7 text-xs"
          placeholder="Search AWB / Order ID"
          value={filters.search}
          onChange={(e) => onChange({ ...filters, search: e.target.value })}
        />
      </div>

      {hasFilters && (
        <Button
          variant="ghost"
          size="sm"
          className="h-8 text-xs text-muted-foreground"
          onClick={() => onChange({ status: "all", courier: "all", search: "" })}
        >
          <X className="mr-1 h-3 w-3" /> Clear
        </Button>
      )}
    </div>
  );
}
