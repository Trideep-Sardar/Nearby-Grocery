/**
 * orderStore.ts
 * Manages order placement and status updates.
 * TODO (Backend): Replace mock data with Firestore/Supabase real-time order collection.
 */
import { create } from 'zustand';
import { Order, CartItem, FulfillmentType, OrderStatus } from '../types';
import { mockOrders } from '../data';
import { PLATFORM_FEE } from '../constants';

interface OrderState {
  orders: Order[];
  // Actions
  placeOrder: (params: {
    customerId: string;
    shopId: string;
    shopName: string;
    items: CartItem[];
    subtotal: number;
    fulfillmentType: FulfillmentType;
    note?: string;
  }) => Order;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  getOrdersByCustomer: (customerId: string) => Order[];
  getOrdersByShop: (shopId: string) => Order[];
  getOrderById: (orderId: string) => Order | undefined;
}

export const useOrderStore = create<OrderState>()((set, get) => ({
  orders: mockOrders,

  placeOrder: ({ customerId, shopId, shopName, items, subtotal, fulfillmentType, note }) => {
    const deliveryFee = fulfillmentType === 'delivery' ? 30 : 0;
    const newOrder: Order = {
      id: `ord${Date.now()}`,
      customerId,
      shopId,
      shopName,
      items,
      subtotal,
      platformFee: PLATFORM_FEE,
      deliveryFee: deliveryFee > 0 ? deliveryFee : undefined,
      total: subtotal + PLATFORM_FEE + deliveryFee,
      status: 'pending',
      fulfillmentType,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      note,
      estimatedPickupTime: fulfillmentType === 'pickup' ? '10–20 mins' : undefined,
    };
    // TODO (Backend): POST to Firestore orders collection / Supabase insert
    set({ orders: [newOrder, ...get().orders] });
    return newOrder;
  },

  updateOrderStatus: (orderId: string, status: OrderStatus) => {
    // TODO (Backend): PATCH order status in Firestore / Supabase
    set({
      orders: get().orders.map((o) =>
        o.id === orderId ? { ...o, status, updatedAt: new Date().toISOString() } : o
      ),
    });
  },

  getOrdersByCustomer: (customerId: string) =>
    get().orders.filter((o) => o.customerId === customerId),

  getOrdersByShop: (shopId: string) =>
    get().orders.filter((o) => o.shopId === shopId),

  getOrderById: (orderId: string) =>
    get().orders.find((o) => o.id === orderId),
}));
