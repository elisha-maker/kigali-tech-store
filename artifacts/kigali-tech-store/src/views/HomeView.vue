<script setup lang="ts">
import { computed } from "vue";
import { RouterLink } from "vue-router";
import AppIcon from "@/components/AppIcon.vue";
import ProductCard from "@/components/ProductCard.vue";
import { useProducts } from "@/composables/useFakeStore";

const { data, loading } = useProducts();

const featured = computed(() => {
  if (!data.value) return [];
  return [...data.value]
    .sort((a, b) => (b.rating?.rate || 0) - (a.rating?.rate || 0))
    .slice(0, 8);
});

const popular = computed(() => {
  if (!data.value) return [];
  return [...data.value]
    .sort((a, b) => (b.rating?.count || 0) - (a.rating?.count || 0))
    .slice(0, 4);
});

const categories = [
  {
    slug: "electronics",
    name: "Electronics",
    blurb: "Phones, laptops, headphones",
    color: "from-rw-blue to-rw-blue-dark",
  },
  {
    slug: "jewelery",
    name: "Accessories",
    blurb: "Smart accessories & lifestyle gear",
    color: "from-rw-green-bright to-rw-green",
  },
];

const valueProps = [
  {
    icon: "truck" as const,
    title: "Same-day Kigali delivery",
    body: "Order before 2pm and we'll bring it to your door before sundown.",
  },
  {
    icon: "shield" as const,
    title: "12-month local warranty",
    body: "Walk into our Kiyovu showroom for hands-on warranty support.",
  },
  {
    icon: "credit-card" as const,
    title: "Pay your way",
    body: "Card, Mobile Money (MoMo), Airtel Money, or installments.",
  },
];
</script>

<template>
  <div>
  <!-- Hero -->
  <section class="hero-gradient relative overflow-hidden text-white">
    <div
      aria-hidden="true"
      class="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-rw-yellow/20 blur-3xl"
    />
    <div
      aria-hidden="true"
      class="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-rw-green-bright/20 blur-3xl"
    />

    <div
      class="relative mx-auto grid max-w-7xl items-center gap-10 px-6 py-16 lg:grid-cols-12 lg:py-24"
    >
      <div class="lg:col-span-7">
        <div
          class="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium uppercase tracking-widest text-rw-yellow"
        >
          <AppIcon name="sparkles" class="h-3.5 w-3.5" />
          New season · Made for Kigali
        </div>
        <h1
          class="mt-5 font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl"
        >
          The gadget store
          <span class="block">
            built for the
            <span class="bg-gradient-to-r from-rw-yellow to-rw-yellow-soft bg-clip-text text-transparent">
              Land of a Thousand Hills.
            </span>
          </span>
        </h1>
        <p class="mt-5 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
          Hand-picked smartphones, laptops, and accessories with same-day delivery
          across Kigali — and an in-country warranty you can actually walk into.
        </p>

        <div class="mt-8 flex flex-wrap gap-3">
          <RouterLink
            :to="{ name: 'products' }"
            class="group inline-flex items-center gap-2 rounded-full bg-rw-yellow px-6 py-3 text-sm font-semibold text-ink shadow-lg shadow-rw-yellow/30 transition hover:bg-rw-yellow-soft hover:shadow-xl"
          >
            Shop the catalog
            <AppIcon
              name="arrow-right"
              class="h-4 w-4 transition group-hover:translate-x-0.5"
            />
          </RouterLink>
          <RouterLink
            :to="{ name: 'products-category', params: { category: 'electronics' } }"
            class="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/5 px-6 py-3 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/10"
          >
            Browse electronics
          </RouterLink>
        </div>

        <dl class="mt-12 grid grid-cols-3 gap-6 border-t border-white/10 pt-6">
          <div>
            <dt class="text-xs uppercase tracking-widest text-white/50">
              Local stock
            </dt>
            <dd class="mt-1 font-display text-2xl font-bold">800+</dd>
          </div>
          <div>
            <dt class="text-xs uppercase tracking-widest text-white/50">
              Cities served
            </dt>
            <dd class="mt-1 font-display text-2xl font-bold">12</dd>
          </div>
          <div>
            <dt class="text-xs uppercase tracking-widest text-white/50">
              Avg rating
            </dt>
            <dd class="mt-1 font-display text-2xl font-bold">4.8 / 5</dd>
          </div>
        </dl>
      </div>

      <!-- Right: floating product preview -->
      <div class="relative lg:col-span-5">
        <div class="grid grid-cols-2 gap-4">
          <template v-if="loading">
            <div
              v-for="i in 4"
              :key="`skeleton-${i}`"
              class="aspect-square rounded-3xl bg-white/20"
            />
          </template>
          <template v-else>
            <div
              v-for="p in popular.slice(0, 4)"
              :key="p.id"
              class="rounded-3xl bg-white/95 p-5 text-ink shadow-2xl shadow-ink/30 backdrop-blur transition hover:-translate-y-1"
            >
              <RouterLink
                :to="{ name: 'product-detail', params: { id: p.id } }"
                class="block"
              >
                <div class="flex aspect-square items-center justify-center">
                  <img
                    :src="p.image"
                    :alt="p.title"
                    class="max-h-32 object-contain mix-blend-multiply"
                  />
                </div>
                <p class="mt-2 line-clamp-1 text-xs font-semibold text-ink/80">
                  {{ p.title }}
                </p>
              </RouterLink>
            </div>
          </template>
        </div>
      </div>
    </div>
  </section>

  <!-- Value props -->
  <section class="diagonal-divider border-y border-line bg-paper">
    <div
      class="mx-auto grid max-w-7xl gap-8 px-6 py-10 sm:grid-cols-3"
    >
      <div
        v-for="vp in valueProps"
        :key="vp.title"
        class="flex items-start gap-4"
      >
        <span
          class="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-rw-blue/10 text-rw-blue-dark"
        >
          <AppIcon :name="vp.icon" class="h-5 w-5" />
        </span>
        <div>
          <h3 class="text-sm font-semibold text-ink">{{ vp.title }}</h3>
          <p class="mt-1 text-sm text-ink/65">{{ vp.body }}</p>
        </div>
      </div>
    </div>
  </section>

  <!-- Categories -->
  <section class="mx-auto max-w-7xl px-6 py-16">
    <div class="flex items-end justify-between gap-4">
      <div>
        <p class="text-xs font-semibold uppercase tracking-widest text-rw-blue-dark">
          Shop by mood
        </p>
        <h2 class="mt-1 font-display text-3xl font-bold tracking-tight text-ink">
          Find your next favorite gadget.
        </h2>
      </div>
      <RouterLink
        :to="{ name: 'products' }"
        class="hidden text-sm font-semibold text-rw-blue-dark hover:text-rw-blue sm:inline"
      >View everything →</RouterLink>
    </div>
    <div class="mt-8 grid gap-5 md:grid-cols-2">
      <RouterLink
        v-for="cat in categories"
        :key="cat.slug"
        :to="{ name: 'products-category', params: { category: cat.slug } }"
        class="group relative flex flex-col justify-between overflow-hidden rounded-3xl bg-gradient-to-br p-8 text-white shadow-lg transition hover:-translate-y-0.5 hover:shadow-2xl"
        :class="cat.color"
      >
        <div
          aria-hidden="true"
          class="absolute -bottom-10 -right-10 h-48 w-48 rounded-full bg-white/10 blur-2xl"
        />
        <div class="relative">
          <p class="text-xs font-semibold uppercase tracking-widest text-white/70">
            Category
          </p>
          <h3 class="mt-2 font-display text-2xl font-bold sm:text-3xl">
            {{ cat.name }}
          </h3>
          <p class="mt-2 max-w-xs text-sm text-white/80">{{ cat.blurb }}</p>
        </div>
        <span
          class="relative mt-10 inline-flex items-center gap-2 text-sm font-semibold text-white"
        >
          Browse {{ cat.name.toLowerCase() }}
          <AppIcon
            name="arrow-right"
            class="h-4 w-4 transition group-hover:translate-x-1"
          />
        </span>
      </RouterLink>
    </div>
  </section>

  <!-- Featured products -->
  <section class="mx-auto max-w-7xl px-6 pb-20">
    <div class="flex items-end justify-between gap-4">
      <div>
        <p class="text-xs font-semibold uppercase tracking-widest text-rw-blue-dark">
          Hand-picked
        </p>
        <h2 class="mt-1 font-display text-3xl font-bold tracking-tight text-ink">
          Top-rated this week
        </h2>
      </div>
      <RouterLink
        :to="{ name: 'products' }"
        class="hidden text-sm font-semibold text-rw-blue-dark hover:text-rw-blue sm:inline"
      >See all products →</RouterLink>
    </div>

    <div
      v-if="loading"
      class="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
    >
      <div
        v-for="i in 8"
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
      class="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
    >
      <ProductCard
        v-for="p in featured"
        :key="p.id"
        :product="p"
      />
    </div>
  </section>

  <!-- Marketing CTA -->
  <section class="mx-auto max-w-7xl px-6 pb-20">
    <div
      class="relative overflow-hidden rounded-3xl bg-ink px-8 py-14 text-white sm:px-14"
    >
      <div
        aria-hidden="true"
        class="absolute -bottom-20 -right-20 h-72 w-72 rounded-full bg-rw-yellow/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        class="absolute -top-20 -left-20 h-72 w-72 rounded-full bg-rw-blue/30 blur-3xl"
      />
      <div class="relative grid items-center gap-6 lg:grid-cols-12">
        <div class="lg:col-span-8">
          <p class="text-xs font-semibold uppercase tracking-widest text-rw-yellow">
            Kigali Tech Club
          </p>
          <h3
            class="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl"
          >
            Join the club. Get drops, deals & repair perks.
          </h3>
          <p class="mt-3 max-w-xl text-sm text-white/70 sm:text-base">
            Members get early access to limited-stock launches, free in-store
            cleaning, and a dedicated WhatsApp line for support.
          </p>
        </div>
        <div class="lg:col-span-4">
          <form class="flex flex-col gap-2 sm:flex-row" @submit.prevent>
            <label class="sr-only" for="newsletter">Your email</label>
            <input
              id="newsletter"
              type="email"
              required
              placeholder="you@kigali.rw"
              class="w-full rounded-full border border-white/20 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/50 focus:border-rw-yellow focus:outline-none focus:ring-2 focus:ring-rw-yellow/30"
            />
            <button
              type="submit"
              class="rounded-full bg-rw-yellow px-5 py-3 text-sm font-semibold text-ink transition hover:bg-rw-yellow-soft"
            >
              Join
            </button>
          </form>
          <p class="mt-2 text-[11px] text-white/50">
            Two messages per week. Unsubscribe anytime.
          </p>
        </div>
      </div>
    </div>
  </section>
  </div>
</template>
