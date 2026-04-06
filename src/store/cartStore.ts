/**
 * cartStore.ts
 * Manages the shopping cart state.
 * TODO (Backend): Persist cart to AsyncStorage or sync with user's account in Firestore/Supabase.
 */
import { create } from 'zustand';
import { CartItem, Product } from '../types';

interface CartState {
  items: CartItem[];
  shopId: string | null;          // Cart is per-shop
  shopName: string | null;
  // Computed
  totalItems: () => number;
  subtotal: () => number;
  // Actions
  addItem: (product: Product, shopId: string, shopName: string) => void;
  removeItem: (productId: string) => void;
  incrementItem: (productId: string) => void;
  decrementItem: (productId: string) => void;
  clearCart: () => void;
  getItemQty: (productId: string) => number;
}

export const useCartStore = create<CartState>()((set, get) => ({
  items: [],
  shopId: null,
  shopName: null,

  totalItems: () => get().items.reduce((sum, i) => sum + i.quantity, 0),

  subtotal: () =>
    get().items.reduce((sum, i) => sum + i.product.price * i.quantity, 0),

  addItem: (product: Product, shopId: string, shopName: string) => {
    const { items, shopId: currentShopId } = get();
    // If adding from a different shop, clear the cart first
    if (currentShopId && currentShopId !== shopId) {
      set({ items: [], shopId, shopName });
    }
    const existing = items.find((i) => i.product.id === product.id);
    if (existing) {
      set({
        items: items.map((i) =>
          i.product.id === product.id ? { ...i, quantity: i.quantity + 1 } : i
        ),
        shopId,
        shopName,
      });
    } else {
      set({ items: [...items, { product, quantity: 1 }], shopId, shopName });
    }
  },

  removeItem: (productId: string) => {
    const newItems = get().items.filter((i) => i.product.id !== productId);
    set({ items: newItems, shopId: newItems.length ? get().shopId : null, shopName: newItems.length ? get().shopName : null });
  },

  incrementItem: (productId: string) => {
    set({
      items: get().items.map((i) =>
        i.product.id === productId ? { ...i, quantity: i.quantity + 1 } : i
      ),
    });
  },

  decrementItem: (productId: string) => {
    const item = get().items.find((i) => i.product.id === productId);
    if (!item) return;
    if (item.quantity === 1) {
      get().removeItem(productId);
    } else {
      set({
        items: get().items.map((i) =>
          i.product.id === productId ? { ...i, quantity: i.quantity - 1 } : i
        ),
      });
    }
  },

  clearCart: () => set({ items: [], shopId: null, shopName: null }),

  getItemQty: (productId: string) => {
    return get().items.find((i) => i.product.id === productId)?.quantity ?? 0;
  },
}));
