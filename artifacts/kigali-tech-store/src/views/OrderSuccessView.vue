<script setup lang="ts">
import { computed } from "vue";
import { RouterLink, useRoute } from "vue-router";
import AppIcon from "@/components/AppIcon.vue";
import { useOrdersStore } from "@/stores/orders";
import { formatRwf } from "@/lib/format";

const route = useRoute();
const orders = useOrdersStore();
const order = computed(() => orders.findById(String(route.params.id)));

const formattedDate = computed(() => {
  if (!order.value) return "";
  return new Date(order.value.placedAt).toLocaleString("en-RW", {
    dateStyle: "medium",
    timeStyle: "short",
  });
});

const expectedDelivery = computed(() => {
  if (!order.value) return "";
  const d = new Date(order.value.placedAt);
  d.setHours(d.getHours() + 6);
  return d.toLocaleString("en-RW", { weekday: "long", hour: "numeric", minute: "2-digit" });
});
</script>

<template>
  <div class="mx-auto max-w-3xl px-4 py-12 sm:px-6">
    <div
      v-if="!order"
      class="rounded-3xl border border-dashed border-line bg-paper p-10 text-center"
    >
      <AppIcon name="info" class="mx-auto h-7 w-7 text-ink/40" />
      <h1 class="mt-3 font-display text-xl font-bold text-ink">
        We couldn't find that order.
      </h1>
      <p class="mt-1 text-sm text-ink/60">
        It may have expired from this device's local history.
      </p>
      <RouterLink
        :to="{ name: 'home' }"
        class="mt-5 inline-flex items-center gap-2 rounded-full bg-rw-blue px-5 py-2 text-sm font-semibold text-white"
      >Back home</RouterLink>
    </div>

    <template v-else>
      <div
        class="overflow-hidden rounded-3xl bg-gradient-to-br from-rw-green-bright to-rw-green p-8 text-white shadow-xl shadow-rw-green/20"
      >
        <div class="flex items-center gap-4">
          <span
            class="grid h-14 w-14 place-items-center rounded-full bg-white/15 backdrop-blur"
          >
            <AppIcon name="check" class="h-8 w-8 text-white" />
          </span>
          <div>
            <p class="text-xs font-semibold uppercase tracking-widest text-white/70">
              Murakoze · Thank you!
            </p>
            <h1 class="font-display text-2xl font-bold sm:text-3xl">
              Order #{{ order.id }} confirmed
            </h1>
          </div>
        </div>
        <p class="mt-4 max-w-xl text-sm text-white/85">
          A confirmation has been sent to <strong>{{ order.customer.email }}</strong>.
          Our Kigali courier will reach you by approximately
          <strong>{{ expectedDelivery }}</strong>.
        </p>
      </div>

      <div class="mt-8 grid gap-6 sm:grid-cols-2">
        <div class="rounded-2xl border border-line bg-paper p-5">
          <h2 class="font-display text-base font-semibold text-ink">Delivery to</h2>
          <p class="mt-2 text-sm text-ink/80">{{ order.customer.name }}</p>
          <p class="text-sm text-ink/60">{{ order.customer.address }}</p>
          <p class="text-sm text-ink/60">
            {{ order.customer.district }}, {{ order.customer.city }}
          </p>
          <p class="mt-2 flex items-center gap-1.5 text-sm text-ink/60">
            <AppIcon name="phone" class="h-3.5 w-3.5" /> {{ order.customer.phone }}
          </p>
        </div>
        <div class="rounded-2xl border border-line bg-paper p-5">
          <h2 class="font-display text-base font-semibold text-ink">Payment</h2>
          <p class="mt-2 text-sm capitalize text-ink/80">
            {{ order.payment.method === "card" ? "Credit/Debit card" : `${order.payment.method} mobile money` }}
            ending in •••• {{ order.payment.last4 }}
          </p>
          <p class="text-sm text-ink/60">Placed on {{ formattedDate }}</p>
        </div>
      </div>

      <section class="mt-8 rounded-2xl border border-line bg-paper p-5">
        <h2 class="font-display text-base font-semibold text-ink">Items</h2>
        <ul class="mt-4 divide-y divide-line">
          <li
            v-for="item in order.items"
            :key="item.id"
            class="flex items-center gap-4 py-4 first:pt-0 last:pb-0"
          >
            <div class="h-14 w-14 shrink-0 rounded-lg bg-cloud p-2">
              <img
                :src="item.image"
                :alt="item.title"
                class="h-full w-full object-contain mix-blend-multiply"
              />
            </div>
            <div class="min-w-0 flex-1">
              <p class="line-clamp-1 text-sm font-semibold text-ink">{{ item.title }}</p>
              <p class="text-xs text-ink/60">Qty {{ item.quantity }}</p>
            </div>
            <p class="text-sm font-semibold text-ink">
              {{ formatRwf(item.priceRwf * item.quantity) }}
            </p>
          </li>
        </ul>
        <dl class="mt-5 space-y-2 border-t border-line pt-4 text-sm">
          <div class="flex justify-between"><dt class="text-ink/60">Subtotal</dt><dd>{{ formatRwf(order.subtotal) }}</dd></div>
          <div class="flex justify-between"><dt class="text-ink/60">VAT</dt><dd>{{ formatRwf(order.tax) }}</dd></div>
          <div class="flex justify-between"><dt class="text-ink/60">Delivery</dt><dd>{{ order.shipping === 0 ? "Free" : formatRwf(order.shipping) }}</dd></div>
          <div class="flex justify-between pt-2 text-base font-bold"><dt>Total</dt><dd>{{ formatRwf(order.total) }}</dd></div>
        </dl>
      </section>

      <div class="mt-8 flex flex-wrap gap-3">
        <RouterLink
          :to="{ name: 'profile-orders' }"
          class="inline-flex items-center gap-2 rounded-full bg-rw-blue px-5 py-2.5 text-sm font-semibold text-white"
        >
          View all orders
        </RouterLink>
        <RouterLink
          :to="{ name: 'products' }"
          class="inline-flex items-center gap-2 rounded-full border border-line bg-paper px-5 py-2.5 text-sm font-semibold text-ink"
        >
          Keep shopping <AppIcon name="arrow-right" class="h-4 w-4" />
        </RouterLink>
      </div>
    </template>
  </div>
</template>
