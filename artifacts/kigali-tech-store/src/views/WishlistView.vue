<script setup lang="ts">
import { computed } from "vue";
import { RouterLink } from "vue-router";
import AppIcon from "@/components/AppIcon.vue";
import { useWishlistStore } from "@/stores/wishlist";
import { useCartStore } from "@/stores/cart";
import { formatUsdAsRwf, shortTitle } from "@/lib/format";
import { useToast } from "@/lib/toast";

const wishlist = useWishlistStore();
const cart = useCartStore();
const { success } = useToast();

const items = computed(() => wishlist.items);

function moveToCart(id: number) {
  const item = items.value.find((i) => i.id === id);
  if (!item) return;
  cart.add(item);
  wishlist.remove(id);
  success(`Moved “${shortTitle(item.title, 28)}” to cart`);
}
</script>

<template>
  <div class="mx-auto max-w-7xl px-4 py-10 sm:px-6">
    <h1 class="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
      Your wishlist
    </h1>
    <p class="mt-1 text-sm text-ink/60">
      Save items you love and come back when you're ready.
    </p>

    <div
      v-if="items.length === 0"
      class="mt-10 rounded-3xl border border-dashed border-line bg-paper p-10 text-center"
    >
      <span class="grid mx-auto h-14 w-14 place-items-center rounded-full bg-cloud text-ink/60">
        <AppIcon name="heart" class="h-7 w-7" />
      </span>
      <h2 class="mt-4 font-display text-xl font-bold text-ink">No saved items yet.</h2>
      <p class="mt-1 text-sm text-ink/60">
        Tap the heart icon on any product to save it here.
      </p>
      <RouterLink
        :to="{ name: 'products' }"
        class="mt-6 inline-flex items-center gap-2 rounded-full bg-rw-blue px-6 py-3 text-sm font-semibold text-white"
      >
        Browse products
      </RouterLink>
    </div>

    <ul
      v-else
      class="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
    >
      <li
        v-for="item in items"
        :key="item.id"
        class="flex flex-col overflow-hidden rounded-2xl border border-line bg-paper"
      >
        <RouterLink
          :to="{ name: 'product-detail', params: { id: item.id } }"
          class="aspect-square bg-cloud p-6"
        >
          <img
            :src="item.image"
            :alt="item.title"
            class="mx-auto h-full w-full object-contain mix-blend-multiply"
          />
        </RouterLink>
        <div class="flex flex-1 flex-col gap-2 p-4">
          <RouterLink
            :to="{ name: 'product-detail', params: { id: item.id } }"
            class="line-clamp-2 text-sm font-semibold text-ink hover:text-rw-blue-dark"
          >{{ item.title }}</RouterLink>
          <p class="font-display text-base font-bold text-ink">
            {{ formatUsdAsRwf(item.price) }}
          </p>
          <div class="mt-auto flex gap-2 pt-2">
            <button
              type="button"
              class="flex-1 rounded-full bg-rw-blue px-3 py-2 text-xs font-semibold text-white hover:bg-rw-blue-dark"
              @click="moveToCart(item.id)"
            >
              Move to cart
            </button>
            <button
              type="button"
              class="grid h-9 w-9 place-items-center rounded-full border border-line text-ink/60 hover:text-red-600"
              aria-label="Remove from wishlist"
              @click="wishlist.remove(item.id)"
            >
              <AppIcon name="trash" class="h-4 w-4" />
            </button>
          </div>
        </div>
      </li>
    </ul>
  </div>
</template>
