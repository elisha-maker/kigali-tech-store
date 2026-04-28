<script setup lang="ts">
import { ref, computed, watch } from "vue";
import { RouterLink, useRouter, useRoute } from "vue-router";
import AppIcon from "@/components/AppIcon.vue";
import { useCartStore } from "@/stores/cart";
import { useWishlistStore } from "@/stores/wishlist";
import { useAuthStore } from "@/stores/auth";

const router = useRouter();
const route = useRoute();
const cart = useCartStore();
const wishlist = useWishlistStore();
const auth = useAuthStore();

const search = ref<string>(typeof route.query.q === "string" ? route.query.q : "");
const menuOpen = ref(false);
const profileOpen = ref(false);

watch(
  () => route.fullPath,
  () => {
    menuOpen.value = false;
    profileOpen.value = false;
  },
);

watch(
  () => route.query.q,
  (q) => {
    if (typeof q === "string") search.value = q;
    else search.value = "";
  },
);

function submitSearch(e: Event) {
  e.preventDefault();
  router.push({
    name: "products",
    query: search.value ? { q: search.value } : {},
  });
}

const navLinks = [
  { to: { name: "home" }, label: "Home" },
  { to: { name: "products" }, label: "Shop" },
  {
    to: { name: "products-category", params: { category: "electronics" } },
    label: "Electronics",
  },
  {
    to: { name: "products-category", params: { category: "jewelery" } },
    label: "Accessories",
  },
];

const cartCount = computed(() => cart.count);
const wishlistCount = computed(() => wishlist.count);
</script>

<template>
  <header
    class="sticky top-0 z-40 border-b border-line/80 bg-paper/85 backdrop-blur supports-[backdrop-filter]:bg-paper/70"
  >
    <!-- Top announcement strip -->
    <div class="bg-rw-blue-deep text-white">
      <div
        class="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-1.5 text-xs sm:px-6"
      >
        <p class="flex items-center gap-2 font-medium">
          <AppIcon name="bolt" class="h-3.5 w-3.5 text-rw-yellow" />
          Free same-day delivery in Kigali on orders over RWF 50,000
        </p>
        <p class="hidden items-center gap-2 sm:flex">
          <AppIcon name="phone" class="h-3.5 w-3.5" /> +250 788 000 000
        </p>
      </div>
    </div>

    <!-- Main bar -->
    <div class="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3 sm:px-6 lg:gap-6">
      <RouterLink
        :to="{ name: 'home' }"
        class="group flex items-center gap-2.5"
        aria-label="Kigali Tech Store home"
      >
        <span
          class="grid h-9 w-9 place-items-center rounded-xl bg-rw-blue text-white shadow-md shadow-rw-blue/30 ring-2 ring-rw-yellow/40"
        >
          <span class="font-display text-sm font-bold tracking-tight">KT</span>
        </span>
        <span class="hidden flex-col leading-tight md:flex">
          <span class="font-display text-base font-bold tracking-tight">
            Kigali Tech Store
          </span>
          <span class="text-[10px] font-medium uppercase tracking-widest text-rw-blue-dark">
            Kigali · Rwanda
          </span>
        </span>
      </RouterLink>

      <!-- Desktop nav -->
      <nav class="ml-2 hidden items-center gap-1 lg:flex" aria-label="Primary">
        <RouterLink
          v-for="link in navLinks"
          :key="link.label"
          :to="link.to"
          class="rounded-lg px-3 py-2 text-sm font-medium text-ink/80 transition hover:bg-cloud hover:text-ink kt-focus"
          active-class="!text-rw-blue-dark"
        >
          {{ link.label }}
        </RouterLink>
      </nav>

      <!-- Search -->
      <form
        class="ml-auto hidden flex-1 max-w-md md:block"
        role="search"
        @submit="submitSearch"
      >
        <label class="sr-only" for="kts-search">Search products</label>
        <div
          class="group flex items-center gap-2 rounded-full border border-line bg-cloud/70 px-4 py-2 transition focus-within:border-rw-blue focus-within:bg-paper focus-within:ring-2 focus-within:ring-rw-blue/20"
        >
          <AppIcon name="search" class="h-4 w-4 text-ink/50" />
          <input
            id="kts-search"
            v-model="search"
            type="search"
            placeholder="Search smartphones, laptops, accessories…"
            class="flex-1 bg-transparent text-sm placeholder:text-ink/40 focus:outline-none"
          />
          <kbd
            class="hidden rounded bg-paper px-1.5 py-0.5 text-[10px] font-semibold text-ink/50 ring-1 ring-line lg:inline-block"
          >Enter</kbd>
        </div>
      </form>

      <!-- Action icons -->
      <div class="ml-auto flex items-center gap-1 md:ml-2">
        <RouterLink
          :to="{ name: 'wishlist' }"
          class="relative grid h-10 w-10 place-items-center rounded-full text-ink/70 transition hover:bg-cloud hover:text-ink kt-focus"
          aria-label="Wishlist"
        >
          <AppIcon name="heart" class="h-5 w-5" />
          <span
            v-if="wishlistCount > 0"
            class="absolute -top-0.5 -right-0.5 grid h-4 min-w-4 place-items-center rounded-full bg-rw-yellow px-1 text-[10px] font-bold text-ink"
            aria-label="`${wishlistCount} items in wishlist`"
          >
            {{ wishlistCount }}
          </span>
        </RouterLink>

        <RouterLink
          :to="{ name: 'cart' }"
          class="relative grid h-10 w-10 place-items-center rounded-full text-ink/70 transition hover:bg-cloud hover:text-ink kt-focus"
          aria-label="Shopping cart"
        >
          <AppIcon name="cart" class="h-5 w-5" />
          <span
            v-if="cartCount > 0"
            class="absolute -top-0.5 -right-0.5 grid h-4 min-w-4 place-items-center rounded-full bg-rw-blue px-1 text-[10px] font-bold text-white"
            :aria-label="`${cartCount} items in cart`"
          >
            {{ cartCount }}
          </span>
        </RouterLink>

        <!-- Auth area -->
        <div class="relative">
          <button
            v-if="auth.isAuthenticated"
            type="button"
            class="ml-1 flex items-center gap-2 rounded-full border border-line bg-paper py-1 pl-1.5 pr-2.5 text-xs font-semibold text-ink transition hover:bg-cloud kt-focus"
            @click="profileOpen = !profileOpen"
            aria-haspopup="true"
            :aria-expanded="profileOpen"
          >
            <span
              class="grid h-7 w-7 place-items-center rounded-full bg-rw-green-bright text-white"
            >{{ auth.initials }}</span>
            <span class="hidden sm:inline">{{ auth.user?.name?.split(" ")[0] }}</span>
            <AppIcon name="chevron-down" class="h-3.5 w-3.5 text-ink/50" />
          </button>
          <RouterLink
            v-else
            :to="{ name: 'login' }"
            class="ml-1 hidden items-center gap-1.5 rounded-full bg-rw-blue px-4 py-2 text-sm font-semibold text-white shadow-sm shadow-rw-blue/30 transition hover:bg-rw-blue-dark sm:inline-flex kt-focus"
          >
            <AppIcon name="user" class="h-4 w-4" /> Sign in
          </RouterLink>

          <transition name="fade">
            <div
              v-if="profileOpen && auth.isAuthenticated"
              class="absolute right-0 mt-2 w-56 overflow-hidden rounded-xl border border-line bg-paper p-1.5 shadow-xl shadow-ink/10"
              role="menu"
            >
              <div class="border-b border-line/80 px-3 py-2.5">
                <p class="text-sm font-semibold text-ink">{{ auth.user?.name }}</p>
                <p class="truncate text-xs text-ink/60">{{ auth.user?.email }}</p>
              </div>
              <RouterLink
                :to="{ name: 'profile-orders' }"
                class="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-ink/80 hover:bg-cloud hover:text-ink"
                role="menuitem"
              >
                <AppIcon name="package" class="h-4 w-4" /> My orders
              </RouterLink>
              <RouterLink
                :to="{ name: 'profile-wishlist' }"
                class="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-ink/80 hover:bg-cloud hover:text-ink"
                role="menuitem"
              >
                <AppIcon name="heart" class="h-4 w-4" /> Saved items
              </RouterLink>
              <RouterLink
                :to="{ name: 'profile-settings' }"
                class="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-ink/80 hover:bg-cloud hover:text-ink"
                role="menuitem"
              >
                <AppIcon name="user" class="h-4 w-4" /> Account
              </RouterLink>
              <button
                type="button"
                class="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-red-600 hover:bg-red-50"
                role="menuitem"
                @click="auth.logout()"
              >
                <AppIcon name="logout" class="h-4 w-4" /> Sign out
              </button>
            </div>
          </transition>
        </div>

        <!-- Mobile menu toggle -->
        <button
          type="button"
          class="grid h-10 w-10 place-items-center rounded-full text-ink/70 transition hover:bg-cloud hover:text-ink kt-focus lg:hidden"
          aria-label="Open menu"
          :aria-expanded="menuOpen"
          @click="menuOpen = !menuOpen"
        >
          <AppIcon :name="menuOpen ? 'x' : 'menu'" class="h-5 w-5" />
        </button>
      </div>
    </div>

    <!-- Mobile search -->
    <form
      class="mx-auto block max-w-7xl px-4 pb-3 md:hidden"
      role="search"
      @submit="submitSearch"
    >
      <label class="sr-only" for="kts-search-mobile">Search products</label>
      <div
        class="flex items-center gap-2 rounded-full border border-line bg-cloud/70 px-4 py-2 focus-within:border-rw-blue focus-within:bg-paper focus-within:ring-2 focus-within:ring-rw-blue/20"
      >
        <AppIcon name="search" class="h-4 w-4 text-ink/50" />
        <input
          id="kts-search-mobile"
          v-model="search"
          type="search"
          placeholder="Search products"
          class="flex-1 bg-transparent text-sm placeholder:text-ink/40 focus:outline-none"
        />
      </div>
    </form>

    <!-- Mobile drawer -->
    <transition name="fade">
      <div v-if="menuOpen" class="border-t border-line/80 bg-paper lg:hidden">
        <nav class="mx-auto max-w-7xl space-y-1 px-4 py-3 sm:px-6" aria-label="Mobile">
          <RouterLink
            v-for="link in navLinks"
            :key="link.label"
            :to="link.to"
            class="block rounded-lg px-3 py-2 text-sm font-medium text-ink/80 hover:bg-cloud"
            active-class="bg-cloud text-rw-blue-dark"
          >
            {{ link.label }}
          </RouterLink>
          <RouterLink
            v-if="!auth.isAuthenticated"
            :to="{ name: 'login' }"
            class="mt-2 flex items-center justify-center gap-2 rounded-lg bg-rw-blue px-4 py-2 text-sm font-semibold text-white"
          >
            Sign in
          </RouterLink>
        </nav>
      </div>
    </transition>
  </header>
</template>
