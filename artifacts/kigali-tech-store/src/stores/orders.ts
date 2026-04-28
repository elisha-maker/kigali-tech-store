import { defineStore } from "pinia";
import type { CartItem, Order, OrderCustomer, OrderPayment } from "@/types";

interface OrdersState {
  orders: Order[];
}

const STORAGE_KEY = "kts.orders";

function load(): OrdersState {
  if (typeof window === "undefined") return { orders: [] };
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { orders: [] };
    return JSON.parse(raw) as OrdersState;
  } catch {
    return { orders: [] };
  }
}

function persist(state: OrdersState) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    /* ignore */
  }
}

function generateId(): string {
  const stamp = Date.now().toString(36).toUpperCase().slice(-5);
  const rand = Math.random().toString(36).toUpperCase().slice(2, 5);
  return `KT-${stamp}${rand}`;
}

interface CreateOrderInput {
  items: CartItem[];
  subtotal: number;
  tax: number;
  shipping: number;
  total: number;
  customer: OrderCustomer;
  payment: OrderPayment;
  userId?: string;
}

export const useOrdersStore = defineStore("orders", {
  state: (): OrdersState => load(),
  getters: {
    list: (s) =>
      [...s.orders].sort(
        (a, b) => new Date(b.placedAt).getTime() - new Date(a.placedAt).getTime(),
      ),
    count: (s) => s.orders.length,
  },
  actions: {
    addOrder(input: CreateOrderInput): Order {
      const order: Order = {
        id: generateId(),
        placedAt: new Date().toISOString(),
        items: input.items.map((i) => ({ ...i })),
        subtotal: input.subtotal,
        tax: input.tax,
        shipping: input.shipping,
        total: input.total,
        customer: { ...input.customer },
        payment: { ...input.payment },
        userId: input.userId,
      };
      this.orders.unshift(order);
      persist(this.$state);
      return order;
    },
    findById(id: string): Order | undefined {
      return this.orders.find((o) => o.id === id);
    },
    clear() {
      this.orders = [];
      persist(this.$state);
    },
  },
});
