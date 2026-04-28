import axios from "axios";
import type { FakeProduct } from "@/types";

export const api = axios.create({
  baseURL: "https://fakestoreapi.com",
  timeout: 15000,
});

const ALLOWED_CATEGORIES = new Set(["electronics", "jewelery"]);

function isTechCategory(c: string) {
  return ALLOWED_CATEGORIES.has(c);
}

export async function fetchAllProducts(): Promise<FakeProduct[]> {
  const { data } = await api.get<FakeProduct[]>("/products");
  return data.filter((p) => isTechCategory(p.category));
}

export async function fetchCategories(): Promise<string[]> {
  const { data } = await api.get<string[]>("/products/categories");
  return data.filter(isTechCategory);
}

export async function fetchProductsByCategory(
  category: string,
): Promise<FakeProduct[]> {
  const { data } = await api.get<FakeProduct[]>(
    `/products/category/${encodeURIComponent(category)}`,
  );
  return data;
}

export async function fetchProduct(id: number | string): Promise<FakeProduct> {
  const { data } = await api.get<FakeProduct>(`/products/${id}`);
  return data;
}
