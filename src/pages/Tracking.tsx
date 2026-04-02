import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { mockShipments, type Shipment, SHIPMENT_STATUSES } from "@/data/shipments";
import { Search, Package, CheckCircle2, Circle } from "lucide-react";

const MILESTONES = ["Booked", "Picked Up", "In Transit", "Out for Delivery", "Delivered"] as const;

function getMilestoneIndex(status: string) {
  if (status === "RTO") return 2; // show up to In Transit for RTO
  return MILESTONES.indexOf(status as typeof MILESTONES[number]);
}

function Timeline({ shipment }: { shipment: Shipment }) {
  const currentIdx = getMilestoneIndex(shipment.status);
  const isRTO = shipment.status === "RTO";

  return (
    <div className="space-y-0">
      {MILESTONES.map((milestone, i) => {
        const completed = i <= currentIdx;
        const isLast = i === MILESTONES.length - 1;
        return (
          <div key={milestone} className="flex gap-3">
            <div className="flex flex-col items-center">
              {completed ? (
                <CheckCircle2 className="h-5 w-5 text-primary shrink-0" />
              ) : (
                <Circle className="h-5 w-5 text-muted-foreground/40 shrink-0" />
              )}
              {!isLast && (
                <div className={`w-px h-8 ${completed && i < currentIdx ? "bg-primary" : "bg-border"}`} />
              )}
            </div>
            <div className="pb-8 last:pb-0">
              <p className={`text-sm font-medium leading-5 ${completed ? "text-foreground" : "text-muted-foreground"}`}>
                {milestone}
              </p>
              {completed && (
                <p className="text-xs text-muted-foreground">
                  {i === 0 ? new Date(shipment.createdAt).toLocaleString() : "—"}
                </p>
              )}
            </div>
          </div>
        );
      })}
      {isRTO && (
        <div className="flex gap-3">
          <div className="flex flex-col items-center">
            <CheckCircle2 className="h-5 w-5 text-destructive shrink-0" />
          </div>
          <div>
            <p className="text-sm font-medium text-destructive">RTO Initiated</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default function Tracking() {
  const [query, setQuery] = useState("");
  const [result, setResult] = useState<Shipment | null | undefined>(undefined);

  const handleTrack = () => {
    if (!query.trim()) return;
    const q = query.trim().toLowerCase();
    const found = mockShipments.find(
      (s) => s.awb.toLowerCase() === q || s.orderId.toLowerCase() === q
    );
    setResult(found ?? null);
  };

  return (
    <div className="space-y-4">
      <h1 className="text-lg font-semibold">Tracking</h1>

      <div className="flex gap-2 max-w-md">
        <Input
          placeholder="Enter AWB or Order ID"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleTrack()}
        />
        <Button onClick={handleTrack} size="sm">
          <Search className="h-4 w-4 mr-1" /> Track
        </Button>
      </div>

      {result === null && (
        <p className="text-sm text-muted-foreground">No shipment found for "{query}".</p>
      )}

      {result && (
        <div className="grid md:grid-cols-2 gap-4 max-w-2xl">
          <Card>
            <CardHeader className="p-4 pb-2">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <Package className="h-4 w-4" /> Shipment Details
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4 pt-0 space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-muted-foreground">AWB</span><span className="font-mono">{result.awb}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Order ID</span><span className="font-mono">{result.orderId}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Courier</span><span>{result.courier}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Status</span><Badge variant={result.status === "Delivered" ? "default" : result.status === "RTO" ? "destructive" : "secondary"}>{result.status}</Badge></div>
              <div className="flex justify-between"><span className="text-muted-foreground">ETA</span><span>{new Date(result.eta).toLocaleDateString()}</span></div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="p-4 pb-2">
              <CardTitle className="text-sm font-medium">Timeline</CardTitle>
            </CardHeader>
            <CardContent className="p-4 pt-0">
              <Timeline shipment={result} />
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
