export interface FakeProduct {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating?: { rate: number; count: number };
}

export interface CartItem {
  id: number;
  title: string;
  image: string;
  category: string;
  priceUsd: number;
  priceRwf: number;
  quantity: number;
}

export interface WishlistItem {
  id: number;
  title: string;
  image: string;
  category: string;
  price: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
}

export type PaymentMethod = "card" | "momo" | "airtel";

export interface OrderCustomer {
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  district: string;
}

export interface OrderPayment {
  method: PaymentMethod;
  last4: string;
}

export interface Order {
  id: string;
  placedAt: string;
  items: CartItem[];
  subtotal: number;
  tax: number;
  shipping: number;
  total: number;
  customer: OrderCustomer;
  payment: OrderPayment;
  userId?: string;
}
