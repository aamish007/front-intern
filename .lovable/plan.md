

## Shipment & Courier Functionality

### 1. Courier Selection Step (in CreateShipmentModal)

Add a new step between "Package Details" and "Review" in the existing 4-step modal, making it 5 steps: Customer → Product → Package → **Courier** → Review.

**Courier step UI:**
- 4-5 courier cards (e.g., Delhivery, BlueDart, Ekart, DTDC, Shadowfax) each showing: name, logo placeholder icon, estimated delivery (ETA in days), price
- Cards styled with border, hover highlight; "Cheapest" and "Recommended" badges on relevant options
- Radio-style selection — clicking a card selects it
- Selected courier carries through to Review step

### 2. Shipments Data Layer

**`src/data/shipments.ts`** — Types and mock data:
- `ShipmentStatus`: "Booked" | "Picked Up" | "In Transit" | "Out for Delivery" | "Delivered" | "RTO"
- `PickupStatus`: "Scheduled" | "Picked Up" | "Failed"
- `Shipment` interface: `id`, `orderId`, `awb`, `courier`, `status`, `pickupStatus`, `createdAt`, `eta`
- 10-12 mock shipments referencing existing order IDs
- `COURIERS` array and `SHIPMENT_STATUSES` array for filters

**`src/hooks/use-shipments.ts`** — Hook mirroring `use-orders.ts` pattern with status/courier filtering and search.

### 3. Shipments Page (`src/pages/Shipments.tsx`)

Rewrite placeholder to match Orders page pattern:

**Filter bar** (`src/components/shipments/ShipmentFilters.tsx`):
- Status dropdown, Courier dropdown, Search input (AWB / Order ID)

**Table** (`src/components/shipments/ShipmentsTable.tsx`):
- Columns: Order ID (mono), AWB Number (mono), Courier, Status (badge), Pickup Status (badge), Created At, Actions dropdown
- Actions: Track (opens toast/placeholder), Download Label (toast)
- Same dense table style, sticky header, loading skeletons, empty/error states
- No checkbox/bulk actions initially (simpler than Orders)

**Composed in `Shipments.tsx`** with header showing shipment count + filters + table.

### 4. Integration

When "Create Shipment" completes in the modal, show a toast with the selected courier name. The mock shipments data is independent (not dynamically added) since there's no backend.

### Files

| File | Action |
|------|--------|
| `src/data/shipments.ts` | Create — types, couriers, mock shipments |
| `src/hooks/use-shipments.ts` | Create — data hook with filtering |
| `src/components/shipments/ShipmentFilters.tsx` | Create |
| `src/components/shipments/ShipmentsTable.tsx` | Create |
| `src/components/orders/CreateShipmentModal.tsx` | Edit — add courier selection as step 4 of 5 |
| `src/pages/Shipments.tsx` | Rewrite |

