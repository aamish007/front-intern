import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { mockOrders } from "@/data/orders";
import { toast } from "sonner";

const REASONS = ["Damaged", "Wrong Item", "Not as Described", "Changed Mind", "Other"];

const mockReturns = [
  { orderId: "ORD-10234", reason: "Damaged", action: "Refund", status: "Approved", date: "2026-03-30" },
  { orderId: "ORD-10241", reason: "Wrong Item", action: "Exchange", status: "Pending", date: "2026-03-31" },
  { orderId: "ORD-10236", reason: "Changed Mind", action: "Refund", status: "Rejected", date: "2026-03-29" },
];

export default function Returns() {
  const [orderId, setOrderId] = useState("");
  const [reason, setReason] = useState("");
  const [action, setAction] = useState("Refund");
  const [notes, setNotes] = useState("");

  const handleSubmit = () => {
    if (!orderId || !reason) {
      toast.error("Please select an order and reason.");
      return;
    }
    toast.success(`Return request created for ${orderId}`);
    setOrderId("");
    setReason("");
    setAction("Refund");
    setNotes("");
  };

  return (
    <div className="space-y-4">
      <h1 className="text-lg font-semibold">Returns</h1>

      <Card className="max-w-lg">
        <CardHeader className="p-4 pb-2">
          <CardTitle className="text-sm font-medium">Create Return Request</CardTitle>
        </CardHeader>
        <CardContent className="p-4 pt-2 space-y-3">
          <div className="space-y-1">
            <Label className="text-xs">Order</Label>
            <Select value={orderId} onValueChange={setOrderId}>
              <SelectTrigger><SelectValue placeholder="Select order" /></SelectTrigger>
              <SelectContent>
                {mockOrders.map((o) => (
                  <SelectItem key={o.id} value={o.id}>{o.id} — {o.customerName}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-1">
            <Label className="text-xs">Reason</Label>
            <Select value={reason} onValueChange={setReason}>
              <SelectTrigger><SelectValue placeholder="Select reason" /></SelectTrigger>
              <SelectContent>
                {REASONS.map((r) => (
                  <SelectItem key={r} value={r}>{r}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-1">
            <Label className="text-xs">Action</Label>
            <RadioGroup value={action} onValueChange={setAction} className="flex gap-4">
              <div className="flex items-center gap-1.5">
                <RadioGroupItem value="Refund" id="refund" />
                <Label htmlFor="refund" className="text-sm font-normal">Refund</Label>
              </div>
              <div className="flex items-center gap-1.5">
                <RadioGroupItem value="Exchange" id="exchange" />
                <Label htmlFor="exchange" className="text-sm font-normal">Exchange</Label>
              </div>
            </RadioGroup>
          </div>

          <div className="space-y-1">
            <Label className="text-xs">Notes (optional)</Label>
            <Textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={2} placeholder="Additional details..." />
          </div>

          <Button size="sm" onClick={handleSubmit}>Submit Request</Button>
        </CardContent>
      </Card>

      <div>
        <h2 className="text-sm font-medium mb-2">Recent Returns</h2>
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="text-xs">Order ID</TableHead>
                <TableHead className="text-xs">Reason</TableHead>
                <TableHead className="text-xs">Action</TableHead>
                <TableHead className="text-xs">Status</TableHead>
                <TableHead className="text-xs">Date</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockReturns.map((r) => (
                <TableRow key={r.orderId}>
                  <TableCell className="font-mono text-xs">{r.orderId}</TableCell>
                  <TableCell className="text-xs">{r.reason}</TableCell>
                  <TableCell className="text-xs">{r.action}</TableCell>
                  <TableCell>
                    <Badge variant={r.status === "Approved" ? "default" : r.status === "Rejected" ? "destructive" : "secondary"} className="text-xs">
                      {r.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-xs">{r.date}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
}
