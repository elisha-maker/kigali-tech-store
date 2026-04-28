<script setup lang="ts">
import { RouterLink } from "vue-router";
import AppIcon from "@/components/AppIcon.vue";

const year = new Date().getFullYear();
</script>

<template>
  <footer class="mt-24 border-t border-line bg-ink text-white/80">
    <div class="mx-auto max-w-7xl px-6 pb-10 pt-16">
      <div class="grid gap-10 md:grid-cols-2 lg:grid-cols-5">
        <!-- Brand -->
        <div class="lg:col-span-2">
          <div class="flex items-center gap-2.5">
            <span
              class="grid h-9 w-9 place-items-center rounded-xl bg-rw-blue text-white ring-2 ring-rw-yellow/40"
            >
              <span class="font-display text-sm font-bold">KT</span>
            </span>
            <span class="font-display text-lg font-bold text-white">
              Kigali Tech Store
            </span>
          </div>
          <p class="mt-4 max-w-md text-sm leading-relaxed text-white/65">
            Premium gadgets and electronics, chosen for the way Kigali lives, works,
            and creates. Backed by an in-country warranty and same-day delivery
            across the city.
          </p>
          <div class="mt-6 flex items-center gap-3">
            <a
              href="#"
              aria-label="Facebook"
              class="grid h-9 w-9 place-items-center rounded-full border border-white/15 text-white/75 transition hover:border-rw-yellow hover:text-rw-yellow"
            >
              <AppIcon name="facebook" class="h-4 w-4" />
            </a>
            <a
              href="#"
              aria-label="Twitter"
              class="grid h-9 w-9 place-items-center rounded-full border border-white/15 text-white/75 transition hover:border-rw-yellow hover:text-rw-yellow"
            >
              <AppIcon name="twitter" class="h-4 w-4" />
            </a>
            <a
              href="#"
              aria-label="Instagram"
              class="grid h-9 w-9 place-items-center rounded-full border border-white/15 text-white/75 transition hover:border-rw-yellow hover:text-rw-yellow"
            >
              <AppIcon name="instagram" class="h-4 w-4" />
            </a>
          </div>
        </div>

        <!-- Shop -->
        <div>
          <h4 class="text-sm font-semibold uppercase tracking-wider text-white">Shop</h4>
          <ul class="mt-4 space-y-2.5 text-sm">
            <li>
              <RouterLink
                :to="{ name: 'products' }"
                class="text-white/70 transition hover:text-rw-yellow"
              >All products</RouterLink>
            </li>
            <li>
              <RouterLink
                :to="{ name: 'products-category', params: { category: 'electronics' } }"
                class="text-white/70 transition hover:text-rw-yellow"
              >Electronics</RouterLink>
            </li>
            <li>
              <RouterLink
                :to="{ name: 'products-category', params: { category: 'jewelery' } }"
                class="text-white/70 transition hover:text-rw-yellow"
              >Accessories</RouterLink>
            </li>
            <li>
              <RouterLink
                :to="{ name: 'wishlist' }"
                class="text-white/70 transition hover:text-rw-yellow"
              >Wishlist</RouterLink>
            </li>
            <li>
              <RouterLink
                :to="{ name: 'cart' }"
                class="text-white/70 transition hover:text-rw-yellow"
              >Your cart</RouterLink>
            </li>
          </ul>
        </div>

        <!-- Help -->
        <div>
          <h4 class="text-sm font-semibold uppercase tracking-wider text-white">Help</h4>
          <ul class="mt-4 space-y-2.5 text-sm">
            <li><a href="#" class="text-white/70 transition hover:text-rw-yellow">Shipping &amp; returns</a></li>
            <li><a href="#" class="text-white/70 transition hover:text-rw-yellow">Warranty</a></li>
            <li><a href="#" class="text-white/70 transition hover:text-rw-yellow">Track an order</a></li>
            <li><a href="#" class="text-white/70 transition hover:text-rw-yellow">Contact support</a></li>
          </ul>
        </div>

        <!-- Visit -->
        <div>
          <h4 class="text-sm font-semibold uppercase tracking-wider text-white">Visit us</h4>
          <ul class="mt-4 space-y-3 text-sm text-white/70">
            <li class="flex items-start gap-2">
              <AppIcon name="mappin" class="mt-0.5 h-4 w-4 text-rw-yellow" />
              <span>KN 4 Avenue, Kiyovu<br />Kigali, Rwanda</span>
            </li>
            <li class="flex items-start gap-2">
              <AppIcon name="phone" class="mt-0.5 h-4 w-4 text-rw-yellow" />
              <span>+250 788 000 000</span>
            </li>
            <li class="flex items-start gap-2">
              <AppIcon name="mail" class="mt-0.5 h-4 w-4 text-rw-yellow" />
              <span>hello@kigalitech.rw</span>
            </li>
          </ul>
        </div>
      </div>

      <div
        class="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 md:flex-row md:items-center"
      >
        <p class="text-xs text-white/50">
          © {{ year }} Kigali Tech Store. Made with care in Rwanda.
        </p>
        <div class="flex items-center gap-3 text-xs text-white/60">
          <span class="font-medium text-white/70">We accept</span>
          <span class="rounded-md border border-white/15 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider">Visa</span>
          <span class="rounded-md border border-white/15 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider">Mastercard</span>
          <span class="rounded-md border border-white/15 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider">MoMo</span>
          <span class="rounded-md border border-white/15 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider">Airtel</span>
        </div>
      </div>
    </div>
  </footer>
</template>
