export type ShipmentStatus = "Booked" | "Picked Up" | "In Transit" | "Out for Delivery" | "Delivered" | "RTO";
export type PickupStatus = "Scheduled" | "Picked Up" | "Failed";

export interface Courier {
  id: string;
  name: string;
  eta: number; // days
  price: number;
  recommended?: boolean;
  cheapest?: boolean;
}

export interface Shipment {
  id: string;
  orderId: string;
  awb: string;
  courier: string;
  status: ShipmentStatus;
  pickupStatus: PickupStatus;
  createdAt: string;
  eta: string;
}

export const COURIERS: Courier[] = [
  { id: "delhivery", name: "Delhivery", eta: 4, price: 62, recommended: true },
  { id: "bluedart", name: "BlueDart", eta: 3, price: 89 },
  { id: "ekart", name: "Ekart", eta: 5, price: 48, cheapest: true },
  { id: "dtdc", name: "DTDC", eta: 5, price: 55 },
  { id: "shadowfax", name: "Shadowfax", eta: 3, price: 75 },
];

export const SHIPMENT_STATUSES: ShipmentStatus[] = ["Booked", "Picked Up", "In Transit", "Out for Delivery", "Delivered", "RTO"];
export const PICKUP_STATUSES: PickupStatus[] = ["Scheduled", "Picked Up", "Failed"];
export const COURIER_NAMES = COURIERS.map((c) => c.name);

export const mockShipments: Shipment[] = [
  { id: "SHP-5001", orderId: "ORD-10233", awb: "AWB784512369", courier: "Delhivery", status: "In Transit", pickupStatus: "Picked Up", createdAt: "2026-03-29T10:00:00Z", eta: "2026-04-02T18:00:00Z" },
  { id: "SHP-5002", orderId: "ORD-10234", awb: "AWB784512370", courier: "BlueDart", status: "Delivered", pickupStatus: "Picked Up", createdAt: "2026-03-28T19:00:00Z", eta: "2026-03-31T18:00:00Z" },
  { id: "SHP-5003", orderId: "ORD-10239", awb: "AWB784512371", courier: "Ekart", status: "In Transit", pickupStatus: "Picked Up", createdAt: "2026-03-30T11:00:00Z", eta: "2026-04-04T18:00:00Z" },
  { id: "SHP-5004", orderId: "ORD-10241", awb: "AWB784512372", courier: "Delhivery", status: "Delivered", pickupStatus: "Picked Up", createdAt: "2026-03-26T14:00:00Z", eta: "2026-03-30T18:00:00Z" },
  { id: "SHP-5005", orderId: "ORD-10243", awb: "AWB784512373", courier: "DTDC", status: "Picked Up", pickupStatus: "Picked Up", createdAt: "2026-03-29T18:00:00Z", eta: "2026-04-03T18:00:00Z" },
  { id: "SHP-5006", orderId: "ORD-10236", awb: "AWB784512374", courier: "Shadowfax", status: "RTO", pickupStatus: "Picked Up", createdAt: "2026-03-27T17:00:00Z", eta: "2026-03-30T18:00:00Z" },
  { id: "SHP-5007", orderId: "ORD-10245", awb: "AWB784512375", courier: "BlueDart", status: "RTO", pickupStatus: "Picked Up", createdAt: "2026-03-27T21:00:00Z", eta: "2026-03-30T18:00:00Z" },
  { id: "SHP-5008", orderId: "ORD-10237", awb: "AWB784512376", courier: "Delhivery", status: "Booked", pickupStatus: "Scheduled", createdAt: "2026-03-31T08:30:00Z", eta: "2026-04-04T18:00:00Z" },
  { id: "SHP-5009", orderId: "ORD-10238", awb: "AWB784512377", courier: "Ekart", status: "Booked", pickupStatus: "Scheduled", createdAt: "2026-03-31T08:00:00Z", eta: "2026-04-05T18:00:00Z" },
  { id: "SHP-5010", orderId: "ORD-10242", awb: "AWB784512378", courier: "DTDC", status: "Booked", pickupStatus: "Failed", createdAt: "2026-03-30T16:00:00Z", eta: "2026-04-04T18:00:00Z" },
  { id: "SHP-5011", orderId: "ORD-10244", awb: "AWB784512379", courier: "Shadowfax", status: "Out for Delivery", pickupStatus: "Picked Up", createdAt: "2026-03-31T09:30:00Z", eta: "2026-04-01T18:00:00Z" },
];
