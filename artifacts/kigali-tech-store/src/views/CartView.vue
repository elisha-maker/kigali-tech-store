<script setup lang="ts">
import { computed } from "vue";
import { RouterLink } from "vue-router";
import AppIcon from "@/components/AppIcon.vue";
import { useCartStore } from "@/stores/cart";
import { formatRwf, shortTitle } from "@/lib/format";
import { useToast } from "@/lib/toast";

const cart = useCartStore();
const { success } = useToast();

const items = computed(() => cart.items);

function inc(id: number) {
  const item = items.value.find((i) => i.id === id);
  if (item) cart.updateQty(id, item.quantity + 1);
}

function dec(id: number) {
  const item = items.value.find((i) => i.id === id);
  if (item) cart.updateQty(id, item.quantity - 1);
}

function remove(id: number, title: string) {
  cart.remove(id);
  success(`Removed “${shortTitle(title, 28)}” from cart`);
}

function clear() {
  cart.clear();
  success("Cart cleared");
}
</script>

<template>
  <div class="mx-auto max-w-7xl px-4 py-10 sm:px-6">
    <h1 class="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
      Your cart
    </h1>
    <p class="mt-1 text-sm text-ink/60">
      {{ cart.count }} item{{ cart.count === 1 ? "" : "s" }} ready for checkout.
    </p>

    <div
      v-if="items.length === 0"
      class="mt-10 rounded-3xl border border-dashed border-line bg-paper p-10 text-center"
    >
      <span class="grid mx-auto h-14 w-14 place-items-center rounded-full bg-cloud text-ink/60">
        <AppIcon name="cart" class="h-7 w-7" />
      </span>
      <h2 class="mt-4 font-display text-xl font-bold text-ink">
        Your cart is empty.
      </h2>
      <p class="mt-1 text-sm text-ink/60">
        Add a few gadgets and we'll get them to your door.
      </p>
      <RouterLink
        :to="{ name: 'products' }"
        class="mt-6 inline-flex items-center gap-2 rounded-full bg-rw-blue px-6 py-3 text-sm font-semibold text-white"
      >
        Start shopping
        <AppIcon name="arrow-right" class="h-4 w-4" />
      </RouterLink>
    </div>

    <div
      v-else
      class="mt-8 grid gap-8 lg:grid-cols-[1fr_360px]"
    >
      <!-- Items -->
      <ul class="space-y-3" aria-label="Cart items">
        <li
          v-for="item in items"
          :key="item.id"
          class="flex flex-col gap-4 rounded-2xl border border-line bg-paper p-4 sm:flex-row sm:items-center"
        >
          <RouterLink
            :to="{ name: 'product-detail', params: { id: item.id } }"
            class="flex aspect-square h-24 w-24 shrink-0 items-center justify-center rounded-xl bg-cloud p-3"
          >
            <img
              :src="item.image"
              :alt="item.title"
              class="max-h-full max-w-full object-contain mix-blend-multiply"
            />
          </RouterLink>

          <div class="min-w-0 flex-1">
            <RouterLink
              :to="{ name: 'product-detail', params: { id: item.id } }"
              class="line-clamp-2 text-sm font-semibold text-ink hover:text-rw-blue-dark"
            >
              {{ item.title }}
            </RouterLink>
            <p class="mt-1 text-xs capitalize text-ink/50">
              {{ item.category === "jewelery" ? "accessories" : item.category }}
            </p>
            <p class="mt-1 text-sm font-semibold text-rw-blue-dark">
              {{ formatRwf(item.priceRwf) }} each
            </p>
          </div>

          <div class="flex items-center justify-between gap-3 sm:flex-col sm:items-end">
            <div
              class="inline-flex items-center overflow-hidden rounded-full border border-line bg-paper"
              role="group"
              aria-label="Quantity"
            >
              <button
                type="button"
                class="grid h-9 w-9 place-items-center text-ink/70 hover:bg-cloud disabled:opacity-40"
                :disabled="item.quantity <= 1"
                aria-label="Decrease"
                @click="dec(item.id)"
              >
                <AppIcon name="minus" class="h-3.5 w-3.5" />
              </button>
              <span class="min-w-8 text-center text-sm font-semibold text-ink">
                {{ item.quantity }}
              </span>
              <button
                type="button"
                class="grid h-9 w-9 place-items-center text-ink/70 hover:bg-cloud"
                aria-label="Increase"
                @click="inc(item.id)"
              >
                <AppIcon name="plus" class="h-3.5 w-3.5" />
              </button>
            </div>

            <p class="font-display text-base font-bold text-ink">
              {{ formatRwf(item.priceRwf * item.quantity) }}
            </p>

            <button
              type="button"
              class="inline-flex items-center gap-1 text-xs font-medium text-red-600 hover:text-red-700"
              @click="remove(item.id, item.title)"
            >
              <AppIcon name="trash" class="h-3.5 w-3.5" /> Remove
            </button>
          </div>
        </li>

        <li class="flex justify-between pt-2 text-sm">
          <RouterLink
            :to="{ name: 'products' }"
            class="inline-flex items-center gap-1 font-semibold text-rw-blue-dark hover:underline"
          >
            <AppIcon name="chevron-left" class="h-4 w-4" /> Continue shopping
          </RouterLink>
          <button
            type="button"
            class="text-ink/60 hover:text-red-600"
            @click="clear"
          >
            Clear cart
          </button>
        </li>
      </ul>

      <!-- Summary -->
      <aside class="self-start rounded-2xl border border-line bg-paper p-6 lg:sticky lg:top-28">
        <h2 class="font-display text-lg font-bold text-ink">Order summary</h2>
        <dl class="mt-4 space-y-2.5 text-sm">
          <div class="flex justify-between">
            <dt class="text-ink/60">Subtotal</dt>
            <dd class="font-medium text-ink">{{ formatRwf(cart.subtotal) }}</dd>
          </div>
          <div class="flex justify-between">
            <dt class="text-ink/60">VAT (18%)</dt>
            <dd class="font-medium text-ink">{{ formatRwf(cart.tax) }}</dd>
          </div>
          <div class="flex justify-between">
            <dt class="text-ink/60">Delivery</dt>
            <dd class="font-medium text-ink">
              <span v-if="cart.shipping === 0" class="text-rw-green-bright">Free</span>
              <span v-else>{{ formatRwf(cart.shipping) }}</span>
            </dd>
          </div>
          <div class="my-3 h-px bg-line" />
          <div class="flex items-baseline justify-between">
            <dt class="text-sm font-semibold text-ink">Total</dt>
            <dd class="font-display text-2xl font-bold text-ink">
              {{ formatRwf(cart.total) }}
            </dd>
          </div>
        </dl>

        <RouterLink
          :to="{ name: 'checkout' }"
          class="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-rw-blue py-3 text-sm font-semibold text-white shadow-sm shadow-rw-blue/30 transition hover:bg-rw-blue-dark"
        >
          <AppIcon name="lock" class="h-4 w-4" /> Secure checkout
        </RouterLink>

        <p class="mt-3 flex items-start gap-2 text-xs text-ink/60">
          <AppIcon name="info" class="mt-0.5 h-3.5 w-3.5" />
          Free delivery within Kigali on orders over RWF 50,000.
        </p>
      </aside>
    </div>
  </div>
</template>
