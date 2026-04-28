import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { CartItem, Location, MenuItem } from '../types';

interface AppState {
  cart: CartItem[];
  location: Location | null;
  isCartOpen: boolean;
  addToCart: (item: MenuItem) => void;
  removeFromCart: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  setLocation: (location: Location) => void;
  setCartOpen: (open: boolean) => void;
}

export const useStore = create<AppState>()(
  persist(
    (set) => ({
      cart: [],
      location: null,
      isCartOpen: false,
      addToCart: (item) =>
        set((state) => {
          const existingItem = state.cart.find((i) => i.id === item.id);
          if (existingItem) {
            return {
              cart: state.cart.map((i) =>
                i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
              ),
              isCartOpen: true,
            };
          }
          return { cart: [...state.cart, { ...item, quantity: 1 }], isCartOpen: true };
        }),
      removeFromCart: (itemId) =>
        set((state) => ({
          cart: state.cart.filter((i) => i.id !== itemId),
        })),
      updateQuantity: (itemId, quantity) =>
        set((state) => ({
          cart: state.cart.map((i) =>
            i.id === itemId ? { ...i, quantity: Math.max(0, quantity) } : i
          ).filter(i => i.quantity > 0),
        })),
      clearCart: () => set({ cart: [] }),
      setLocation: (location) => set({ location }),
      setCartOpen: (open) => set({ isCartOpen: open }),
    }),
    {
      name: 'cfa-storage',
    }
  )
);
