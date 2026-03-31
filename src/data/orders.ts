export type OrderStatus = "Pending" | "Confirmed" | "Shipped" | "Delivered" | "Cancelled" | "RTO";
export type PaymentType = "COD" | "Prepaid";

export interface Order {
  id: string;
  customerName: string;
  phone: string;
  city: string;
  paymentType: PaymentType;
  orderValue: number;
  status: OrderStatus;
  createdAt: string;
  address: string;
  pincode: string;
  sku: string;
  weight: number;
}

export const ORDER_STATUSES: OrderStatus[] = ["Pending", "Confirmed", "Shipped", "Delivered", "Cancelled", "RTO"];
export const PAYMENT_TYPES: PaymentType[] = ["COD", "Prepaid"];

export const mockOrders: Order[] = [
  { id: "ORD-10231", customerName: "Rahul Sharma", phone: "9876543210", city: "Mumbai", paymentType: "COD", orderValue: 1249, status: "Pending", createdAt: "2026-03-30T14:22:00Z", address: "B-12, Andheri West", pincode: "400058", sku: "SKU-A101", weight: 0.5 },
  { id: "ORD-10232", customerName: "Priya Patel", phone: "9823456789", city: "Ahmedabad", paymentType: "Prepaid", orderValue: 3599, status: "Confirmed", createdAt: "2026-03-30T12:10:00Z", address: "14, SG Highway", pincode: "380015", sku: "SKU-B203", weight: 1.2 },
  { id: "ORD-10233", customerName: "Amit Kumar", phone: "9812345678", city: "Delhi", paymentType: "COD", orderValue: 899, status: "Shipped", createdAt: "2026-03-29T09:45:00Z", address: "C-45, Rohini Sector 7", pincode: "110085", sku: "SKU-C305", weight: 0.3 },
  { id: "ORD-10234", customerName: "Sneha Reddy", phone: "9845678901", city: "Hyderabad", paymentType: "Prepaid", orderValue: 2150, status: "Delivered", createdAt: "2026-03-28T18:30:00Z", address: "Flat 302, Banjara Hills", pincode: "500034", sku: "SKU-D410", weight: 0.8 },
  { id: "ORD-10235", customerName: "Vikram Singh", phone: "9867890123", city: "Jaipur", paymentType: "COD", orderValue: 4750, status: "Cancelled", createdAt: "2026-03-28T11:15:00Z", address: "22, MI Road", pincode: "302001", sku: "SKU-E512", weight: 2.0 },
  { id: "ORD-10236", customerName: "Ananya Iyer", phone: "9834567890", city: "Chennai", paymentType: "Prepaid", orderValue: 1875, status: "RTO", createdAt: "2026-03-27T16:50:00Z", address: "10, T Nagar", pincode: "600017", sku: "SKU-F601", weight: 0.6 },
  { id: "ORD-10237", customerName: "Karan Mehta", phone: "9801234567", city: "Pune", paymentType: "COD", orderValue: 999, status: "Pending", createdAt: "2026-03-31T08:05:00Z", address: "A-5, Kothrud", pincode: "411038", sku: "SKU-G702", weight: 0.4 },
  { id: "ORD-10238", customerName: "Divya Nair", phone: "9856789012", city: "Bangalore", paymentType: "Prepaid", orderValue: 6200, status: "Confirmed", createdAt: "2026-03-31T07:30:00Z", address: "HSR Layout, Sector 2", pincode: "560102", sku: "SKU-H815", weight: 1.5 },
  { id: "ORD-10239", customerName: "Rohit Gupta", phone: "9878901234", city: "Lucknow", paymentType: "COD", orderValue: 1450, status: "Shipped", createdAt: "2026-03-30T10:20:00Z", address: "Gomti Nagar, Block B", pincode: "226010", sku: "SKU-I903", weight: 0.7 },
  { id: "ORD-10240", customerName: "Meera Joshi", phone: "9890123456", city: "Kolkata", paymentType: "Prepaid", orderValue: 3100, status: "Pending", createdAt: "2026-03-31T06:45:00Z", address: "Salt Lake, Sector V", pincode: "700091", sku: "SKU-J011", weight: 1.0 },
  { id: "ORD-10241", customerName: "Suresh Rao", phone: "9812340987", city: "Nagpur", paymentType: "COD", orderValue: 750, status: "Delivered", createdAt: "2026-03-26T13:00:00Z", address: "Dharampeth, Ward 3", pincode: "440010", sku: "SKU-K120", weight: 0.2 },
  { id: "ORD-10242", customerName: "Neha Agarwal", phone: "9823450987", city: "Indore", paymentType: "Prepaid", orderValue: 2899, status: "Confirmed", createdAt: "2026-03-30T15:40:00Z", address: "Vijay Nagar, AB Road", pincode: "452010", sku: "SKU-L234", weight: 0.9 },
  { id: "ORD-10243", customerName: "Ajay Tiwari", phone: "9834560987", city: "Patna", paymentType: "COD", orderValue: 1100, status: "Shipped", createdAt: "2026-03-29T17:25:00Z", address: "Boring Road, Lane 4", pincode: "800001", sku: "SKU-M345", weight: 0.5 },
  { id: "ORD-10244", customerName: "Pooja Deshmukh", phone: "9845670987", city: "Nashik", paymentType: "Prepaid", orderValue: 5400, status: "Pending", createdAt: "2026-03-31T09:10:00Z", address: "College Road", pincode: "422005", sku: "SKU-N456", weight: 1.8 },
  { id: "ORD-10245", customerName: "Manish Verma", phone: "9856780987", city: "Chandigarh", paymentType: "COD", orderValue: 1999, status: "RTO", createdAt: "2026-03-27T20:00:00Z", address: "Sector 17, Block C", pincode: "160017", sku: "SKU-O567", weight: 0.6 },
  { id: "ORD-10246", customerName: "Ritu Saxena", phone: "9867890987", city: "Bhopal", paymentType: "Prepaid", orderValue: 3250, status: "Cancelled", createdAt: "2026-03-28T14:35:00Z", address: "MP Nagar, Zone 1", pincode: "462011", sku: "SKU-P678", weight: 1.1 },
  { id: "ORD-10247", customerName: "Deepak Chauhan", phone: "9878900987", city: "Surat", paymentType: "COD", orderValue: 825, status: "Confirmed", createdAt: "2026-03-30T19:55:00Z", address: "Adajan, Ring Road", pincode: "395009", sku: "SKU-Q789", weight: 0.3 },
];
