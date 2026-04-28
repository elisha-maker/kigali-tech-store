<script setup lang="ts">
import type { FakeProduct } from "@/types";
import ProductCard from "@/components/ProductCard.vue";

defineProps<{ products: FakeProduct[]; loading?: boolean; skeletonCount?: number }>();
</script>

<template>
  <div
    v-if="loading"
    class="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
  >
    <div
      v-for="i in skeletonCount || 8"
      :key="i"
      class="overflow-hidden rounded-2xl border border-line bg-paper"
    >
      <div class="aspect-square skeleton" />
      <div class="space-y-2 p-4">
        <div class="h-3 w-1/3 skeleton" />
        <div class="h-4 w-3/4 skeleton" />
        <div class="h-4 w-1/2 skeleton" />
      </div>
    </div>
  </div>
  <div
    v-else
    class="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
  >
    <ProductCard
      v-for="product in products"
      :key="product.id"
      :product="product"
    />
  </div>
</template>
