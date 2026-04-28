<script setup lang="ts">
import { RouterLink } from "vue-router";
import AppIcon from "@/components/AppIcon.vue";
</script>

<template>
  <div class="mx-auto flex min-h-[60vh] max-w-3xl flex-col items-center justify-center px-6 py-20 text-center">
    <p class="text-xs font-semibold uppercase tracking-widest text-rw-blue-dark">
      404
    </p>
    <h1 class="mt-3 font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl">
      We can't find that page.
    </h1>
    <p class="mt-4 max-w-md text-sm text-ink/60">
      The link may be outdated or the page might have moved. Let's get you back to the catalog.
    </p>
    <div class="mt-8 flex flex-wrap justify-center gap-3">
      <RouterLink
        :to="{ name: 'home' }"
        class="inline-flex items-center gap-2 rounded-full bg-rw-blue px-5 py-2.5 text-sm font-semibold text-white"
      >Back home</RouterLink>
      <RouterLink
        :to="{ name: 'products' }"
        class="inline-flex items-center gap-2 rounded-full border border-line bg-paper px-5 py-2.5 text-sm font-semibold text-ink"
      >Browse products <AppIcon name="arrow-right" class="h-4 w-4" /></RouterLink>
    </div>
  </div>
</template>
