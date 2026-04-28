import { defineStore } from "pinia";
import type { FakeProduct, WishlistItem } from "@/types";

interface WishlistState {
  items: WishlistItem[];
}

const STORAGE_KEY = "kts.wishlist";

function load(): WishlistState {
  if (typeof window === "undefined") return { items: [] };
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { items: [] };
    return JSON.parse(raw) as WishlistState;
  } catch {
    return { items: [] };
  }
}

function persist(state: WishlistState) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    /* ignore */
  }
}

function fromProduct(p: FakeProduct): WishlistItem {
  return {
    id: p.id,
    title: p.title,
    image: p.image,
    category: p.category,
    price: p.price,
  };
}

export const useWishlistStore = defineStore("wishlist", {
  state: (): WishlistState => load(),
  getters: {
    count: (s) => s.items.length,
  },
  actions: {
    has(id: number): boolean {
      return this.items.some((i) => i.id === id);
    },
    toggle(product: FakeProduct) {
      const idx = this.items.findIndex((i) => i.id === product.id);
      if (idx === -1) {
        this.items.push(fromProduct(product));
      } else {
        this.items.splice(idx, 1);
      }
      persist(this.$state);
    },
    add(product: FakeProduct) {
      if (this.has(product.id)) return;
      this.items.push(fromProduct(product));
      persist(this.$state);
    },
    remove(id: number) {
      this.items = this.items.filter((i) => i.id !== id);
      persist(this.$state);
    },
    clear() {
      this.items = [];
      persist(this.$state);
    },
  },
});
