// ─────────────────────────────────────────────
//  Nearby Grocery – Core TypeScript Types
// ─────────────────────────────────────────────

export interface User {
  id: string;
  name: string;
  phone: string;
  email?: string;
  address?: string;
  role: 'customer' | 'owner';
}

export interface Category {
  id: string;
  name: string;
  icon: string; // emoji or icon name
  color: string;
}

export interface Product {
  id: string;
  shopId: string;
  categoryId: string;
  name: string;
  description?: string;
  price: number; // in ₹
  unit: string; // e.g. "kg", "500g", "piece"
  image?: string;
  inStock: boolean;
  isPopular?: boolean;
}

export interface Shop {
  id: string;
  ownerId: string;
  name: string;
  ownerName: string;
  phone: string;
  address: string;
  area: string;
  city: string;
  distance: number; // in km
  rating: number;
  reviewCount: number;
  isOpen: boolean;
  openTime: string;
  closeTime: string;
  image?: string;
  categories: string[]; // category IDs
  deliveryAvailable: boolean;
  minimumOrderAmount: number;
  platformFee: number;
}

export type OrderStatus =
  | 'pending'
  | 'confirmed'
  | 'preparing'
  | 'ready'
  | 'picked_up'
  | 'delivered'
  | 'cancelled';

export type FulfillmentType = 'pickup' | 'delivery';

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Order {
  id: string;
  customerId: string;
  shopId: string;
  shopName: string;
  items: CartItem[];
  subtotal: number;
  platformFee: number;
  deliveryFee?: number;
  total: number;
  status: OrderStatus;
  fulfillmentType: FulfillmentType;
  createdAt: string; // ISO date string
  updatedAt: string;
  note?: string;
  estimatedPickupTime?: string;
}

// Navigation param types
export type RootStackParamList = {
  Welcome: undefined;
  CustomerLogin: undefined;
  OwnerLogin: undefined;
  CustomerTabs: undefined;
  ShopDetail: { shopId: string };
  Cart: undefined;
  Checkout: undefined;
  OrderSuccess: { orderId: string };
  OrderDetail: { orderId: string };
  OwnerTabs: undefined;
  OwnerOrderDetail: { orderId: string };
};

export type CustomerTabParamList = {
  Home: undefined;
  MyOrders: undefined;
  Profile: undefined;
};

export type OwnerTabParamList = {
  Dashboard: undefined;
  IncomingOrders: undefined;
  OwnerProfile: undefined;
};
