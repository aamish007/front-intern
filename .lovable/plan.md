

## Orders Page

### Overview
Replace the placeholder Orders page with a full-featured operational orders table including filters, bulk actions, a detail drawer, and proper loading/empty/error states.

### Data Layer
- Create `src/data/orders.ts` with TypeScript types (`Order`, `OrderStatus`, `PaymentType`) and 15-20 mock orders with realistic logistics data (Indian cities, phone numbers, COD/Prepaid, statuses like Pending/Confirmed/Shipped/Delivered/Cancelled/RTO).
- Create `src/hooks/use-orders.ts` with a custom hook that simulates async loading (500ms delay), returns `{ orders, isLoading, error }`, and supports filtering by status, payment type, and search query.

### Filter Bar (`src/components/orders/OrderFilters.tsx`)
- Horizontal bar at top: Status `<Select>`, Payment Type `<Select>`, Search `<Input>` (searches Order ID, customer name, city).
- Dense spacing, small components. "Clear filters" link when any filter is active.

### Orders Table (`src/components/orders/OrdersTable.tsx`)
- Full-width table with sticky header using shadcn `Table` components.
- Columns: Checkbox (select), Order ID (monospace), Customer Name, Phone, City, Payment Type, Order Value (right-aligned, formatted ₹), Status (colored `Badge`), Created At (formatted date), Actions (`DropdownMenu` with View Details / Create Shipment / Cancel Order).
- Row click triggers drawer open (except on checkbox/actions columns).
- Checkbox in header for select-all. Selected count shown in a bulk action bar.

### Bulk Action Bar (`src/components/orders/BulkActionBar.tsx`)
- Appears when 1+ rows selected. Shows "{n} orders selected" + "Create Shipment" button. Fixed/sticky at bottom or inline above table.

### Order Detail Drawer (`src/components/orders/OrderDetailDrawer.tsx`)
- Right-side `Sheet` showing full order details: all fields from the table plus any additional info. Header with Order ID, close button.

### States
- **Loading**: Table skeleton rows (8 rows of `Skeleton` cells matching column widths).
- **Empty**: Centered illustration-free message "No orders found" with suggestion to adjust filters.
- **Error**: Alert with retry button.

### Main Page (`src/pages/Orders.tsx`)
- Composes: page header "Orders" with order count, `OrderFilters`, `OrdersTable`, `BulkActionBar`, `OrderDetailDrawer`.
- Manages state: selected rows, active filters, drawer open/selected order.

### Files
| File | Action |
|------|--------|
| `src/data/orders.ts` | Create — types + mock data |
| `src/hooks/use-orders.ts` | Create — data hook with filtering |
| `src/components/orders/OrderFilters.tsx` | Create |
| `src/components/orders/OrdersTable.tsx` | Create |
| `src/components/orders/BulkActionBar.tsx` | Create |
| `src/components/orders/OrderDetailDrawer.tsx` | Create |
| `src/pages/Orders.tsx` | Rewrite |

No routing or layout changes needed — Orders route already exists.

