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
  <div class="rounded-2xl border border-line bg-paper p-6">
    <h2 class="font-display text-xl font-bold text-ink">Saved items</h2>
    <p class="mt-1 text-sm text-ink/60">
      {{ items.length }} product{{ items.length === 1 ? "" : "s" }} saved for later.
    </p>

    <div
      v-if="items.length === 0"
      class="mt-8 rounded-xl border border-dashed border-line bg-cloud/40 p-8 text-center"
    >
      <AppIcon name="heart" class="mx-auto h-7 w-7 text-ink/40" />
      <p class="mt-3 text-sm text-ink/70">No saved items yet.</p>
      <RouterLink
        :to="{ name: 'products' }"
        class="mt-4 inline-flex items-center gap-2 rounded-full bg-rw-blue px-5 py-2 text-sm font-semibold text-white"
      >Browse products</RouterLink>
    </div>

    <ul
      v-else
      class="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
    >
      <li
        v-for="item in items"
        :key="item.id"
        class="flex flex-col overflow-hidden rounded-2xl border border-line bg-paper"
      >
        <RouterLink
          :to="{ name: 'product-detail', params: { id: item.id } }"
          class="aspect-square bg-cloud p-5"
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
            >Move to cart</button>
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
