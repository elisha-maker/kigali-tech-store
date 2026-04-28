<script setup lang="ts">
import { computed } from "vue";
import { RouterLink } from "vue-router";
import type { FakeProduct } from "@/types";
import AppIcon from "@/components/AppIcon.vue";
import { formatUsdAsRwf, shortTitle } from "@/lib/format";
import { useCartStore } from "@/stores/cart";
import { useWishlistStore } from "@/stores/wishlist";
import { useToast } from "@/lib/toast";

const props = defineProps<{ product: FakeProduct }>();

const cart = useCartStore();
const wishlist = useWishlistStore();
const { success } = useToast();

const inWishlist = computed(() => wishlist.has(props.product.id));

function handleAddToCart() {
  cart.add(props.product);
  success(`Added “${shortTitle(props.product.title, 32)}” to cart`);
}

function handleToggleWishlist() {
  const wasIn = inWishlist.value;
  wishlist.toggle(props.product);
  success(wasIn ? "Removed from wishlist" : "Saved to wishlist");
}

const stars = computed(() => {
  const r = Math.round(props.product.rating?.rate || 0);
  return [1, 2, 3, 4, 5].map((n) => n <= r);
});

const fakeStock = computed(() => {
  return ((props.product.id * 7) % 12) + 3; // deterministic 3-14
});
</script>

<template>
  <article
    class="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-paper transition hover:-translate-y-0.5 hover:border-rw-blue/30 hover:shadow-xl hover:shadow-ink/5"
  >
    <button
      type="button"
      class="absolute right-3 top-3 z-10 grid h-9 w-9 place-items-center rounded-full bg-paper/90 text-ink/70 shadow-sm shadow-ink/10 backdrop-blur transition hover:scale-105 hover:text-red-500 kt-focus"
      :aria-label="inWishlist ? 'Remove from wishlist' : 'Add to wishlist'"
      :aria-pressed="inWishlist"
      @click="handleToggleWishlist"
    >
      <AppIcon
        :name="inWishlist ? 'heart-filled' : 'heart'"
        class="h-4.5 w-4.5"
        :class="inWishlist ? 'text-red-500' : ''"
      />
    </button>

    <RouterLink
      :to="{ name: 'product-detail', params: { id: product.id } }"
      class="block aspect-square overflow-hidden bg-cloud p-6"
    >
      <img
        :src="product.image"
        :alt="product.title"
        loading="lazy"
        class="product-img mx-auto h-full w-full object-contain mix-blend-multiply"
      />
    </RouterLink>

    <div class="flex flex-1 flex-col gap-3 p-4">
      <div class="flex items-center justify-between gap-2">
        <span
          class="text-[10px] font-semibold uppercase tracking-wider text-rw-blue-dark"
        >
          {{ product.category === "jewelery" ? "Accessories" : product.category }}
        </span>
        <div class="flex items-center gap-1 text-xs text-ink/60">
          <span class="flex items-center text-rw-yellow">
            <AppIcon
              v-for="(filled, i) in stars"
              :key="i"
              :name="filled ? 'star-filled' : 'star'"
              class="h-3 w-3"
            />
          </span>
          <span class="font-medium">({{ product.rating?.count ?? 0 }})</span>
        </div>
      </div>

      <RouterLink
        :to="{ name: 'product-detail', params: { id: product.id } }"
        class="line-clamp-2 text-sm font-semibold leading-snug text-ink hover:text-rw-blue-dark"
      >
        {{ product.title }}
      </RouterLink>

      <div class="mt-auto flex items-end justify-between gap-2">
        <div>
          <p class="font-display text-lg font-bold tracking-tight text-ink">
            {{ formatUsdAsRwf(product.price) }}
          </p>
          <p class="text-[11px] font-medium text-rw-green">
            {{ fakeStock }} in stock · Kigali
          </p>
        </div>
        <button
          type="button"
          class="grid h-10 w-10 place-items-center rounded-xl bg-rw-blue text-white shadow-sm shadow-rw-blue/30 transition hover:bg-rw-blue-dark active:scale-95 kt-focus"
          aria-label="Add to cart"
          @click="handleAddToCart"
        >
          <AppIcon name="cart" class="h-4.5 w-4.5" />
        </button>
      </div>
    </div>
  </article>
</template>
