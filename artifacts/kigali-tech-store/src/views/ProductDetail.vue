<script setup lang="ts">
import { computed, ref, toRef, watch } from "vue";
import { RouterLink, useRoute, useRouter } from "vue-router";
import AppIcon from "@/components/AppIcon.vue";
import ProductCard from "@/components/ProductCard.vue";
import { useProduct, useProducts } from "@/composables/useFakeStore";
import { formatUsdAsRwf, shortTitle } from "@/lib/format";
import { useCartStore } from "@/stores/cart";
import { useWishlistStore } from "@/stores/wishlist";
import { useToast } from "@/lib/toast";

const route = useRoute();
const router = useRouter();
const idRef = toRef(() => Number(route.params.id));
const { data: product, loading, error } = useProduct(idRef);
const { data: allProducts } = useProducts();

const cart = useCartStore();
const wishlist = useWishlistStore();
const { success } = useToast();

const qty = ref(1);

watch(idRef, () => {
  qty.value = 1;
});

const inWishlist = computed(() =>
  product.value ? wishlist.has(product.value.id) : false,
);

const stars = computed(() => {
  const r = Math.round(product.value?.rating?.rate || 0);
  return [1, 2, 3, 4, 5].map((n) => n <= r);
});

const subtotalPreview = computed(() => {
  if (!product.value) return 0;
  return product.value.price * qty.value;
});

const related = computed(() => {
  if (!product.value || !allProducts.value) return [];
  return allProducts.value
    .filter(
      (p) => p.category === product.value!.category && p.id !== product.value!.id,
    )
    .slice(0, 4);
});

function addToCart() {
  if (!product.value) return;
  cart.add(product.value, qty.value);
  success(`Added ${qty.value} × “${shortTitle(product.value.title, 28)}”`);
}

function buyNow() {
  if (!product.value) return;
  cart.add(product.value, qty.value);
  router.push({ name: "checkout" });
}

function toggleWishlist() {
  if (!product.value) return;
  const wasIn = inWishlist.value;
  wishlist.toggle(product.value);
  success(wasIn ? "Removed from wishlist" : "Saved to wishlist");
}
</script>

<template>
  <div class="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:py-12">
    <div
      v-if="loading"
      class="grid gap-10 lg:grid-cols-2"
    >
      <div class="aspect-square w-full skeleton rounded-3xl" />
      <div class="space-y-4">
        <div class="h-4 w-1/3 skeleton" />
        <div class="h-8 w-3/4 skeleton" />
        <div class="h-6 w-1/2 skeleton" />
        <div class="h-32 w-full skeleton" />
        <div class="h-12 w-full skeleton" />
      </div>
    </div>

    <div
      v-else-if="error"
      class="rounded-2xl border border-red-200 bg-red-50 p-8 text-center text-sm text-red-700"
    >
      <AppIcon name="alert" class="mx-auto h-6 w-6" />
      <p class="mt-2 font-semibold">{{ error }}</p>
      <RouterLink
        :to="{ name: 'products' }"
        class="mt-4 inline-flex items-center gap-2 text-rw-blue-dark hover:underline"
      >Back to products</RouterLink>
    </div>

    <template v-else-if="product">
      <nav class="text-xs font-medium text-ink/50">
        <RouterLink :to="{ name: 'home' }" class="hover:text-ink">Home</RouterLink>
        <span class="px-1.5">/</span>
        <RouterLink :to="{ name: 'products' }" class="hover:text-ink">Shop</RouterLink>
        <span class="px-1.5">/</span>
        <RouterLink
          :to="{ name: 'products-category', params: { category: product.category } }"
          class="capitalize hover:text-ink"
        >
          {{ product.category === "jewelery" ? "Accessories" : product.category }}
        </RouterLink>
        <span class="px-1.5">/</span>
        <span class="text-ink">{{ shortTitle(product.title, 32) }}</span>
      </nav>

      <div class="mt-6 grid gap-10 lg:grid-cols-2">
        <!-- Gallery -->
        <div
          class="relative flex aspect-square items-center justify-center overflow-hidden rounded-3xl border border-line bg-cloud p-10"
        >
          <button
            type="button"
            class="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-paper/95 text-ink/70 shadow-md backdrop-blur transition hover:scale-105 hover:text-red-500"
            :aria-label="inWishlist ? 'Remove from wishlist' : 'Add to wishlist'"
            :aria-pressed="inWishlist"
            @click="toggleWishlist"
          >
            <AppIcon
              :name="inWishlist ? 'heart-filled' : 'heart'"
              class="h-5 w-5"
              :class="inWishlist ? 'text-red-500' : ''"
            />
          </button>
          <img
            :src="product.image"
            :alt="product.title"
            class="max-h-full max-w-full object-contain mix-blend-multiply"
          />
        </div>

        <!-- Info -->
        <div class="flex flex-col">
          <p class="text-xs font-semibold uppercase tracking-widest text-rw-blue-dark">
            {{ product.category === "jewelery" ? "Accessories" : product.category }}
          </p>
          <h1
            class="mt-2 font-display text-2xl font-bold leading-tight tracking-tight text-ink sm:text-3xl"
          >
            {{ product.title }}
          </h1>

          <div class="mt-3 flex items-center gap-3 text-sm">
            <span class="flex items-center text-rw-yellow">
              <AppIcon
                v-for="(filled, i) in stars"
                :key="i"
                :name="filled ? 'star-filled' : 'star'"
                class="h-4 w-4"
              />
            </span>
            <span class="font-medium text-ink/70">
              {{ product.rating?.rate?.toFixed(1) }} ({{ product.rating?.count }} reviews)
            </span>
            <span class="text-ink/30">·</span>
            <span class="font-medium text-rw-green-bright">In stock in Kigali</span>
          </div>

          <div class="mt-6 flex items-baseline gap-3">
            <span class="font-display text-3xl font-bold tracking-tight text-ink">
              {{ formatUsdAsRwf(product.price) }}
            </span>
            <span class="text-sm text-ink/50">VAT included</span>
          </div>

          <p class="mt-5 text-sm leading-relaxed text-ink/70">
            {{ product.description }}
          </p>

          <!-- Quantity & actions -->
          <div class="mt-7 flex flex-wrap items-stretch gap-3">
            <div
              class="inline-flex items-center overflow-hidden rounded-full border border-line bg-paper"
              role="group"
              aria-label="Quantity"
            >
              <button
                type="button"
                class="grid h-11 w-11 place-items-center text-ink/70 hover:bg-cloud disabled:opacity-40"
                :disabled="qty <= 1"
                aria-label="Decrease quantity"
                @click="qty = Math.max(1, qty - 1)"
              >
                <AppIcon name="minus" class="h-4 w-4" />
              </button>
              <span class="min-w-10 text-center font-semibold text-ink">{{ qty }}</span>
              <button
                type="button"
                class="grid h-11 w-11 place-items-center text-ink/70 hover:bg-cloud"
                aria-label="Increase quantity"
                @click="qty = Math.min(99, qty + 1)"
              >
                <AppIcon name="plus" class="h-4 w-4" />
              </button>
            </div>

            <button
              type="button"
              class="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-rw-blue px-6 py-3 text-sm font-semibold text-white shadow-sm shadow-rw-blue/30 transition hover:bg-rw-blue-dark"
              @click="addToCart"
            >
              <AppIcon name="cart" class="h-4 w-4" />
              Add to cart · {{ formatUsdAsRwf(subtotalPreview) }}
            </button>
            <button
              type="button"
              class="inline-flex items-center justify-center gap-2 rounded-full bg-rw-yellow px-6 py-3 text-sm font-semibold text-ink shadow-sm shadow-rw-yellow/30 transition hover:bg-rw-yellow-soft"
              @click="buyNow"
            >
              <AppIcon name="bolt" class="h-4 w-4" /> Buy now
            </button>
          </div>

          <!-- Trust -->
          <ul
            class="mt-8 grid grid-cols-1 gap-3 rounded-2xl border border-line bg-cloud/40 p-4 text-sm sm:grid-cols-3"
          >
            <li class="flex items-start gap-2">
              <AppIcon name="truck" class="mt-0.5 h-5 w-5 text-rw-blue-dark" />
              <span class="text-ink/70">Same-day delivery in Kigali</span>
            </li>
            <li class="flex items-start gap-2">
              <AppIcon name="shield" class="mt-0.5 h-5 w-5 text-rw-green-bright" />
              <span class="text-ink/70">12-month local warranty</span>
            </li>
            <li class="flex items-start gap-2">
              <AppIcon name="credit-card" class="mt-0.5 h-5 w-5 text-rw-yellow" />
              <span class="text-ink/70">Card, MoMo, Airtel accepted</span>
            </li>
          </ul>
        </div>
      </div>

      <!-- Related -->
      <section v-if="related.length > 0" class="mt-20">
        <div class="flex items-end justify-between">
          <h2 class="font-display text-2xl font-bold tracking-tight text-ink">
            You may also like
          </h2>
          <RouterLink
            :to="{ name: 'products-category', params: { category: product.category } }"
            class="text-sm font-semibold text-rw-blue-dark hover:underline"
          >
            More like this →
          </RouterLink>
        </div>
        <div
          class="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          <ProductCard v-for="p in related" :key="p.id" :product="p" />
        </div>
      </section>
    </template>
  </div>
</template>
