

## Add Tracking, Returns, and Tools Pages

### 1. Tracking Page (`src/pages/Tracking.tsx`)

- AWB/Order ID input with a "Track" button
- On submit, look up matching shipment from `mockShipments` by AWB or Order ID
- If found: show shipment summary card (AWB, courier, order ID, ETA) + vertical timeline of status milestones (Booked → Picked Up → In Transit → Out for Delivery → Delivered), with completed steps highlighted and timestamps
- If not found: inline "No shipment found" message
- Timeline uses simple div-based vertical stepper (circle + line), no extra library

### 2. Returns Page (`src/pages/Returns.tsx`)

- "Create Return Request" form inside a Card
- Fields:
  - **Order ID**: Select dropdown populated from `mockOrders` (showing Order ID + customer name)
  - **Reason**: Select dropdown (Damaged, Wrong Item, Not as Described, Changed Mind, Other)
  - **Action**: Radio toggle — Refund / Exchange
  - **Notes**: Optional textarea
- Submit shows a success toast
- Below the form: a static table of 2-3 hardcoded mock return requests showing Order ID, Reason, Action, Status, Date

### 3. Tools Page (`src/pages/Tools.tsx`)

Two cards side by side:

**Serviceability Checker**
- Pickup pincode input + Delivery pincode input + "Check" button
- On submit: mock result showing Available/Not Available with estimated delivery days and available couriers

**Rate Calculator**
- Weight input (kg), Payment type toggle (COD/Prepaid), Pickup pincode, Delivery pincode
- "Calculate" button
- Shows a table of courier rates (from `COURIERS` data) with adjusted pricing based on weight, plus COD surcharge if applicable

### Files

| File | Action |
|------|--------|
| `src/pages/Tracking.tsx` | Rewrite |
| `src/pages/Returns.tsx` | Rewrite |
| `src/pages/Tools.tsx` | Rewrite |

No new components directory needed — each page is self-contained. Uses existing data from `shipments.ts` and `orders.ts`.

