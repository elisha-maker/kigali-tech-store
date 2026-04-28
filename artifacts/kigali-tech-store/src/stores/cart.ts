import { defineStore } from "pinia";
import type { CartItem, FakeProduct } from "@/types";
import { usdToRwf } from "@/lib/format";

interface CartState {
  items: CartItem[];
}

const STORAGE_KEY = "kts.cart";
const TAX_RATE = 0.18;
const FREE_SHIPPING_THRESHOLD = 50_000;
const SHIPPING_FEE = 2_500;

function load(): CartState {
  if (typeof window === "undefined") return { items: [] };
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { items: [] };
    return JSON.parse(raw) as CartState;
  } catch {
    return { items: [] };
  }
}

function persist(state: CartState) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    /* ignore */
  }
}

function fromProduct(product: FakeProduct, quantity = 1): CartItem {
  return {
    id: product.id,
    title: product.title,
    image: product.image,
    category: product.category,
    priceUsd: product.price,
    priceRwf: usdToRwf(product.price),
    quantity,
  };
}

export const useCartStore = defineStore("cart", {
  state: (): CartState => load(),
  getters: {
    count: (s) => s.items.reduce((acc, i) => acc + i.quantity, 0),
    subtotal: (s) =>
      s.items.reduce((acc, i) => acc + i.priceRwf * i.quantity, 0),
    tax(): number {
      return Math.round(this.subtotal * TAX_RATE);
    },
    shipping(): number {
      if (this.subtotal === 0) return 0;
      return this.subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
    },
    total(): number {
      return this.subtotal + this.tax + this.shipping;
    },
  },
  actions: {
    add(product: FakeProduct, quantity = 1) {
      const existing = this.items.find((i) => i.id === product.id);
      if (existing) {
        existing.quantity = Math.min(99, existing.quantity + quantity);
      } else {
        this.items.push(fromProduct(product, quantity));
      }
      persist(this.$state);
    },
    remove(id: number) {
      this.items = this.items.filter((i) => i.id !== id);
      persist(this.$state);
    },
    updateQty(id: number, quantity: number) {
      const item = this.items.find((i) => i.id === id);
      if (!item) return;
      if (quantity <= 0) {
        this.remove(id);
        return;
      }
      item.quantity = Math.min(99, quantity);
      persist(this.$state);
    },
    clear() {
      this.items = [];
      persist(this.$state);
    },
  },
});

export const CART_CONSTANTS = {
  TAX_RATE,
  FREE_SHIPPING_THRESHOLD,
  SHIPPING_FEE,
};
