<script setup lang="ts">
import { computed, ref, watch } from "vue";
import { RouterLink, useRoute, useRouter } from "vue-router";
import AppIcon from "@/components/AppIcon.vue";
import ProductCard from "@/components/ProductCard.vue";
import { useProducts, useCategories } from "@/composables/useFakeStore";
import { USD_TO_RWF } from "@/lib/format";

const route = useRoute();
const router = useRouter();

const { data: products, loading: loadingProducts, error: productsError } =
  useProducts();
const { data: categories } = useCategories();

const search = ref<string>(typeof route.query.q === "string" ? route.query.q : "");
const sort = ref<string>(typeof route.query.sort === "string" ? route.query.sort : "featured");
const minPrice = ref<number | null>(null);
const maxPrice = ref<number | null>(null);
const activeCategory = ref<string>(
  typeof route.params.category === "string" ? route.params.category : "",
);

watch(
  () => route.params.category,
  (c) => {
    activeCategory.value = typeof c === "string" ? c : "";
  },
);

watch(
  () => route.query.q,
  (q) => {
    search.value = typeof q === "string" ? q : "";
  },
);

watch(
  () => route.query.sort,
  (s) => {
    sort.value = typeof s === "string" ? s : "featured";
  },
);

watch(sort, (s) => {
  router.replace({ query: { ...route.query, sort: s === "featured" ? undefined : s } });
});

const displayCategories = computed(() => {
  const list = categories.value || [];
  return list.map((c) => ({
    slug: c,
    label: c === "jewelery" ? "accessories" : c,
  }));
});

const filtered = computed(() => {
  if (!products.value) return [];
  let list = [...products.value];

  if (activeCategory.value) {
    list = list.filter((p) => p.category === activeCategory.value);
  }

  const q = search.value.trim().toLowerCase();
  if (q) {
    list = list.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q),
    );
  }

  if (minPrice.value !== null) {
    list = list.filter((p) => p.price * USD_TO_RWF >= (minPrice.value as number));
  }
  if (maxPrice.value !== null) {
    list = list.filter((p) => p.price * USD_TO_RWF <= (maxPrice.value as number));
  }

  switch (sort.value) {
    case "price-asc":
      list.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      list.sort((a, b) => b.price - a.price);
      break;
    case "rating":
      list.sort((a, b) => (b.rating?.rate || 0) - (a.rating?.rate || 0));
      break;
    case "name":
      list.sort((a, b) => a.title.localeCompare(b.title));
      break;
    default:
      break;
  }

  return list;
});

function clearFilters() {
  search.value = "";
  minPrice.value = null;
  maxPrice.value = null;
  activeCategory.value = "";
  sort.value = "featured";
  router.replace({ query: {} });
}

const filterDrawerOpen = ref(false);
</script>

<template>
  <div class="mx-auto max-w-7xl px-4 py-10 sm:px-6">
    <!-- Header -->
    <div class="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
      <div>
        <nav class="text-xs font-medium text-ink/50">
          <RouterLink :to="{ name: 'home' }" class="hover:text-ink">Home</RouterLink>
          <span class="px-1.5">/</span>
          <span class="text-ink">All products</span>
        </nav>
        <h1 class="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          Browse the catalog
        </h1>
        <p class="mt-1 text-sm text-ink/60">
          {{ filtered.length }} product{{ filtered.length === 1 ? "" : "s" }} ready to ship from Kigali.
        </p>
      </div>

      <div class="flex flex-wrap items-center gap-2">
        <button
          type="button"
          class="inline-flex items-center gap-2 rounded-full border border-line bg-paper px-4 py-2 text-sm font-medium text-ink hover:bg-cloud lg:hidden"
          @click="filterDrawerOpen = true"
        >
          <AppIcon name="filter" class="h-4 w-4" /> Filters
        </button>
        <label class="sr-only" for="sort">Sort</label>
        <select
          id="sort"
          v-model="sort"
          class="rounded-full border border-line bg-paper px-4 py-2 text-sm font-medium text-ink kt-focus"
        >
          <option value="featured">Featured</option>
          <option value="rating">Best rated</option>
          <option value="price-asc">Price: low to high</option>
          <option value="price-desc">Price: high to low</option>
          <option value="name">Name (A-Z)</option>
        </select>
      </div>
    </div>

    <div class="mt-8 grid gap-8 lg:grid-cols-[260px_1fr]">
      <!-- Sidebar -->
      <aside
        class="hidden self-start rounded-2xl border border-line bg-paper p-5 lg:block"
        aria-label="Filters"
      >
        <div class="space-y-6">
          <div>
            <h3 class="text-xs font-semibold uppercase tracking-widest text-ink/60">
              Category
            </h3>
            <ul class="mt-3 space-y-1.5 text-sm">
              <li>
                <button
                  type="button"
                  class="flex w-full items-center justify-between rounded-lg px-2 py-1.5 text-left transition hover:bg-cloud"
                  :class="activeCategory === '' ? 'bg-cloud font-semibold text-rw-blue-dark' : 'text-ink/80'"
                  @click="activeCategory = ''"
                >
                  All
                </button>
              </li>
              <li v-for="c in displayCategories" :key="c.slug">
                <button
                  type="button"
                  class="flex w-full items-center justify-between rounded-lg px-2 py-1.5 text-left capitalize transition hover:bg-cloud"
                  :class="activeCategory === c.slug ? 'bg-cloud font-semibold text-rw-blue-dark' : 'text-ink/80'"
                  @click="activeCategory = c.slug"
                >
                  {{ c.label }}
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 class="text-xs font-semibold uppercase tracking-widest text-ink/60">
              Price (RWF)
            </h3>
            <div class="mt-3 grid grid-cols-2 gap-2 text-sm">
              <input
                type="number"
                v-model.number="minPrice"
                placeholder="Min"
                min="0"
                class="rounded-lg border border-line bg-paper px-3 py-2 kt-focus"
              />
              <input
                type="number"
                v-model.number="maxPrice"
                placeholder="Max"
                min="0"
                class="rounded-lg border border-line bg-paper px-3 py-2 kt-focus"
              />
            </div>
          </div>

          <button
            type="button"
            class="w-full rounded-full border border-line bg-cloud px-4 py-2 text-sm font-semibold text-ink/80 hover:bg-line/50"
            @click="clearFilters"
          >
            Reset filters
          </button>
        </div>
      </aside>

      <!-- Mobile drawer -->
      <transition name="fade">
        <div
          v-if="filterDrawerOpen"
          class="fixed inset-0 z-50 bg-ink/50 lg:hidden"
          @click="filterDrawerOpen = false"
        >
          <div
            class="absolute right-0 top-0 h-full w-72 bg-paper p-5"
            @click.stop
          >
            <div class="flex items-center justify-between">
              <h3 class="font-display text-lg font-bold">Filters</h3>
              <button
                type="button"
                class="grid h-9 w-9 place-items-center rounded-full hover:bg-cloud"
                aria-label="Close filters"
                @click="filterDrawerOpen = false"
              >
                <AppIcon name="x" class="h-5 w-5" />
              </button>
            </div>
            <div class="mt-6 space-y-6">
              <div>
                <h4 class="text-xs font-semibold uppercase tracking-widest text-ink/60">
                  Category
                </h4>
                <ul class="mt-3 space-y-1.5 text-sm">
                  <li>
                    <button
                      type="button"
                      class="flex w-full items-center justify-between rounded-lg px-2 py-1.5 text-left transition hover:bg-cloud"
                      :class="activeCategory === '' ? 'bg-cloud font-semibold text-rw-blue-dark' : 'text-ink/80'"
                      @click="activeCategory = ''"
                    >All</button>
                  </li>
                  <li v-for="c in displayCategories" :key="c.slug">
                    <button
                      type="button"
                      class="flex w-full items-center justify-between rounded-lg px-2 py-1.5 text-left capitalize transition hover:bg-cloud"
                      :class="activeCategory === c.slug ? 'bg-cloud font-semibold text-rw-blue-dark' : 'text-ink/80'"
                      @click="activeCategory = c.slug"
                    >{{ c.label }}</button>
                  </li>
                </ul>
              </div>
              <div>
                <h4 class="text-xs font-semibold uppercase tracking-widest text-ink/60">
                  Price (RWF)
                </h4>
                <div class="mt-3 grid grid-cols-2 gap-2 text-sm">
                  <input
                    type="number"
                    v-model.number="minPrice"
                    placeholder="Min"
                    class="rounded-lg border border-line bg-paper px-3 py-2 kt-focus"
                  />
                  <input
                    type="number"
                    v-model.number="maxPrice"
                    placeholder="Max"
                    class="rounded-lg border border-line bg-paper px-3 py-2 kt-focus"
                  />
                </div>
              </div>
              <button
                type="button"
                class="w-full rounded-full bg-rw-blue px-4 py-2.5 text-sm font-semibold text-white"
                @click="filterDrawerOpen = false"
              >
                Show {{ filtered.length }} results
              </button>
            </div>
          </div>
        </div>
      </transition>

      <!-- Results -->
      <section>
        <div
          v-if="loadingProducts"
          class="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3"
        >
          <div
            v-for="i in 9"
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
          v-else-if="productsError"
          class="rounded-2xl border border-red-200 bg-red-50 p-8 text-center text-sm text-red-700"
        >
          <AppIcon name="alert" class="mx-auto h-6 w-6" />
          <p class="mt-2 font-semibold">{{ productsError }}</p>
        </div>
        <div
          v-else-if="filtered.length === 0"
          class="rounded-2xl border border-dashed border-line bg-paper p-10 text-center"
        >
          <AppIcon name="search" class="mx-auto h-8 w-8 text-ink/40" />
          <h3 class="mt-3 font-display text-lg font-semibold text-ink">
            No products match those filters.
          </h3>
          <p class="mt-1 text-sm text-ink/60">
            Try clearing filters or searching for something else.
          </p>
          <button
            type="button"
            class="mt-5 rounded-full bg-rw-blue px-5 py-2 text-sm font-semibold text-white"
            @click="clearFilters"
          >
            Reset filters
          </button>
        </div>
        <div
          v-else
          class="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3"
        >
          <ProductCard
            v-for="p in filtered"
            :key="p.id"
            :product="p"
          />
        </div>
      </section>
    </div>
  </div>
</template>
