<script setup lang="ts">
import { computed } from "vue";
import { RouterLink } from "vue-router";
import AppIcon from "@/components/AppIcon.vue";
import { useOrdersStore } from "@/stores/orders";
import { useAuthStore } from "@/stores/auth";
import { formatRwf } from "@/lib/format";

const orders = useOrdersStore();
const auth = useAuthStore();

const myOrders = computed(() => {
  const list = orders.list;
  if (!auth.user) return list;
  return list.filter((o) => !o.userId || o.userId === auth.user!.id);
});
</script>

<template>
  <div class="rounded-2xl border border-line bg-paper p-6">
    <h2 class="font-display text-xl font-bold text-ink">My orders</h2>
    <p class="mt-1 text-sm text-ink/60">
      Orders placed from this device. {{ myOrders.length }} total.
    </p>

    <div
      v-if="myOrders.length === 0"
      class="mt-8 rounded-xl border border-dashed border-line bg-cloud/40 p-8 text-center"
    >
      <AppIcon name="package" class="mx-auto h-7 w-7 text-ink/40" />
      <p class="mt-3 text-sm text-ink/70">You haven't placed any orders yet.</p>
      <RouterLink
        :to="{ name: 'products' }"
        class="mt-4 inline-flex items-center gap-2 rounded-full bg-rw-blue px-5 py-2 text-sm font-semibold text-white"
      >Start shopping</RouterLink>
    </div>

    <ul v-else class="mt-6 space-y-3">
      <li
        v-for="order in myOrders"
        :key="order.id"
        class="rounded-2xl border border-line bg-paper p-4 transition hover:border-rw-blue/40"
      >
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p class="text-xs font-semibold uppercase tracking-widest text-ink/50">
              Order #{{ order.id }}
            </p>
            <p class="mt-0.5 text-sm font-semibold text-ink">
              {{ new Date(order.placedAt).toLocaleDateString("en-RW", { dateStyle: "medium" }) }}
            </p>
          </div>
          <span
            class="rounded-full bg-rw-green-bright/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-rw-green-bright"
          >Delivered</span>
        </div>

        <div class="mt-4 flex items-center gap-2 overflow-x-auto pb-2">
          <div
            v-for="item in order.items"
            :key="item.id"
            class="h-12 w-12 shrink-0 rounded-lg bg-cloud p-1.5"
            :title="item.title"
          >
            <img
              :src="item.image"
              :alt="item.title"
              class="h-full w-full object-contain mix-blend-multiply"
            />
          </div>
        </div>

        <div class="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4 text-sm">
          <p class="text-ink/60">
            {{ order.items.reduce((n, i) => n + i.quantity, 0) }} item(s) ·
            <span class="capitalize">{{ order.payment.method }}</span> ••••{{ order.payment.last4 }}
          </p>
          <p class="font-display text-base font-bold text-ink">
            {{ formatRwf(order.total) }}
          </p>
        </div>
      </li>
    </ul>
  </div>
</template>
