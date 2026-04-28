import { ref, watch, type Ref } from "vue";
import {
  fetchAllProducts,
  fetchCategories,
  fetchProduct,
  fetchProductsByCategory,
} from "@/lib/api";
import type { FakeProduct } from "@/types";

interface AsyncState<T> {
  data: Ref<T | null>;
  loading: Ref<boolean>;
  error: Ref<string | null>;
  refetch: () => Promise<void>;
}

function makeAsync<T>(loader: () => Promise<T>): AsyncState<T> {
  const data = ref<T | null>(null) as Ref<T | null>;
  const loading = ref(true);
  const error = ref<string | null>(null);

  const refetch = async () => {
    loading.value = true;
    error.value = null;
    try {
      data.value = await loader();
    } catch (e) {
      error.value =
        e instanceof Error ? e.message : "Something went wrong loading data.";
    } finally {
      loading.value = false;
    }
  };

  void refetch();

  return { data, loading, error, refetch };
}

export function useProducts() {
  return makeAsync(fetchAllProducts);
}

export function useCategories() {
  return makeAsync(fetchCategories);
}

export function useProductsByCategory(categoryRef: Ref<string>) {
  const data = ref<FakeProduct[] | null>(null) as Ref<FakeProduct[] | null>;
  const loading = ref(true);
  const error = ref<string | null>(null);

  const refetch = async () => {
    loading.value = true;
    error.value = null;
    try {
      data.value = await fetchProductsByCategory(categoryRef.value);
    } catch (e) {
      error.value =
        e instanceof Error ? e.message : "Something went wrong loading data.";
    } finally {
      loading.value = false;
    }
  };

  watch(categoryRef, () => void refetch(), { immediate: true });

  return { data, loading, error, refetch };
}

export function useProduct(idRef: Ref<number | string>) {
  const data = ref<FakeProduct | null>(null) as Ref<FakeProduct | null>;
  const loading = ref(true);
  const error = ref<string | null>(null);

  const refetch = async () => {
    loading.value = true;
    error.value = null;
    try {
      data.value = await fetchProduct(idRef.value);
    } catch (e) {
      error.value =
        e instanceof Error ? e.message : "Something went wrong loading data.";
    } finally {
      loading.value = false;
    }
  };

  watch(idRef, () => void refetch(), { immediate: true });

  return { data, loading, error, refetch };
}
