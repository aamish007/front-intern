import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { COURIERS } from "@/data/shipments";
import { CheckCircle2, XCircle } from "lucide-react";

function ServiceabilityChecker() {
  const [pickup, setPickup] = useState("");
  const [delivery, setDelivery] = useState("");
  const [result, setResult] = useState<null | { available: boolean; days: number; couriers: string[] }>(null);

  const handleCheck = () => {
    if (!pickup.trim() || !delivery.trim()) return;
    // Mock: available if both are 6-digit numbers
    const valid = /^\d{6}$/.test(pickup) && /^\d{6}$/.test(delivery);
    if (valid) {
      const available = COURIERS.filter((_, i) => (parseInt(delivery) + i) % 5 !== 0);
      setResult({
        available: available.length > 0,
        days: 3 + (parseInt(delivery.slice(-1)) % 3),
        couriers: available.map((c) => c.name),
      });
    } else {
      setResult({ available: false, days: 0, couriers: [] });
    }
  };

  return (
    <Card>
      <CardHeader className="p-4 pb-2">
        <CardTitle className="text-sm font-medium">Serviceability Checker</CardTitle>
      </CardHeader>
      <CardContent className="p-4 pt-2 space-y-3">
        <div className="grid grid-cols-2 gap-2">
          <div className="space-y-1">
            <Label className="text-xs">Pickup Pincode</Label>
            <Input value={pickup} onChange={(e) => setPickup(e.target.value)} placeholder="110001" />
          </div>
          <div className="space-y-1">
            <Label className="text-xs">Delivery Pincode</Label>
            <Input value={delivery} onChange={(e) => setDelivery(e.target.value)} placeholder="400001" />
          </div>
        </div>
        <Button size="sm" onClick={handleCheck}>Check</Button>

        {result && (
          <div className="text-sm space-y-1 pt-1">
            <div className="flex items-center gap-1.5">
              {result.available ? (
                <><CheckCircle2 className="h-4 w-4 text-primary" /><span className="font-medium">Serviceable</span></>
              ) : (
                <><XCircle className="h-4 w-4 text-destructive" /><span className="font-medium">Not Serviceable</span></>
              )}
            </div>
            {result.available && (
              <>
                <p className="text-muted-foreground text-xs">Est. delivery: {result.days} days</p>
                <div className="flex gap-1 flex-wrap">
                  {result.couriers.map((c) => (
                    <Badge key={c} variant="secondary" className="text-xs">{c}</Badge>
                  ))}
                </div>
              </>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function RateCalculator() {
  const [weight, setWeight] = useState("0.5");
  const [paymentType, setPaymentType] = useState("Prepaid");
  const [rates, setRates] = useState<{ name: string; base: number; total: number }[] | null>(null);

  const handleCalc = () => {
    const w = parseFloat(weight) || 0.5;
    const codSurcharge = paymentType === "COD" ? 30 : 0;
    const computed = COURIERS.map((c) => {
      const base = Math.round(c.price * Math.max(1, w * 2));
      return { name: c.name, base, total: base + codSurcharge };
    }).sort((a, b) => a.total - b.total);
    setRates(computed);
  };

  return (
    <Card>
      <CardHeader className="p-4 pb-2">
        <CardTitle className="text-sm font-medium">Rate Calculator</CardTitle>
      </CardHeader>
      <CardContent className="p-4 pt-2 space-y-3">
        <div className="space-y-1">
          <Label className="text-xs">Weight (kg)</Label>
          <Input type="number" step="0.1" min="0.1" value={weight} onChange={(e) => setWeight(e.target.value)} />
        </div>
        <div className="space-y-1">
          <Label className="text-xs">Payment Type</Label>
          <RadioGroup value={paymentType} onValueChange={setPaymentType} className="flex gap-4">
            <div className="flex items-center gap-1.5">
              <RadioGroupItem value="Prepaid" id="prepaid" />
              <Label htmlFor="prepaid" className="text-sm font-normal">Prepaid</Label>
            </div>
            <div className="flex items-center gap-1.5">
              <RadioGroupItem value="COD" id="cod" />
              <Label htmlFor="cod" className="text-sm font-normal">COD</Label>
            </div>
          </RadioGroup>
        </div>
        <Button size="sm" onClick={handleCalc}>Calculate</Button>

        {rates && (
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="text-xs">Courier</TableHead>
                  <TableHead className="text-xs text-right">Base</TableHead>
                  {paymentType === "COD" && <TableHead className="text-xs text-right">COD Fee</TableHead>}
                  <TableHead className="text-xs text-right">Total</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {rates.map((r, i) => (
                  <TableRow key={r.name}>
                    <TableCell className="text-xs">
                      {r.name} {i === 0 && <Badge variant="secondary" className="text-[10px] ml-1">Cheapest</Badge>}
                    </TableCell>
                    <TableCell className="text-xs text-right">₹{r.base}</TableCell>
                    {paymentType === "COD" && <TableCell className="text-xs text-right">₹30</TableCell>}
                    <TableCell className="text-xs text-right font-medium">₹{r.total}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

export default function Tools() {
  return (
    <div className="space-y-4">
      <h1 className="text-lg font-semibold">Tools</h1>
      <div className="grid md:grid-cols-2 gap-4">
        <ServiceabilityChecker />
        <RateCalculator />
      </div>
    </div>
  );
}
