<script setup lang="ts">
import { RouterLink, RouterView } from "vue-router";
import { useAuthStore } from "@/stores/auth";
import AppIcon from "@/components/AppIcon.vue";

const auth = useAuthStore();

const tabs = [
  { name: "profile-orders", label: "My orders", icon: "package" as const },
  { name: "profile-wishlist", label: "Saved items", icon: "heart" as const },
  { name: "profile-settings", label: "Account", icon: "user" as const },
];
</script>

<template>
  <div class="mx-auto max-w-7xl px-4 py-10 sm:px-6">
    <div class="rounded-3xl bg-gradient-to-br from-rw-blue to-rw-blue-dark p-6 text-white sm:p-8">
      <div class="flex items-center gap-4">
        <span
          class="grid h-14 w-14 place-items-center rounded-full bg-white/15 text-lg font-bold backdrop-blur"
        >{{ auth.initials }}</span>
        <div>
          <p class="text-xs font-semibold uppercase tracking-widest text-white/70">
            Welcome back
          </p>
          <h1 class="font-display text-2xl font-bold sm:text-3xl">
            {{ auth.user?.name }}
          </h1>
          <p class="text-sm text-white/80">{{ auth.user?.email }}</p>
        </div>
      </div>
    </div>

    <div class="mt-8 grid gap-6 lg:grid-cols-[240px_1fr]">
      <aside class="self-start" aria-label="Account navigation">
        <ul class="overflow-hidden rounded-2xl border border-line bg-paper text-sm">
          <li v-for="tab in tabs" :key="tab.name">
            <RouterLink
              :to="{ name: tab.name }"
              class="flex items-center gap-3 px-4 py-3 font-medium text-ink/70 transition hover:bg-cloud"
              active-class="bg-cloud text-rw-blue-dark"
            >
              <AppIcon :name="tab.icon" class="h-4 w-4" />
              {{ tab.label }}
            </RouterLink>
          </li>
          <li>
            <button
              type="button"
              class="flex w-full items-center gap-3 border-t border-line px-4 py-3 text-left font-medium text-red-600 transition hover:bg-red-50"
              @click="auth.logout()"
            >
              <AppIcon name="logout" class="h-4 w-4" /> Sign out
            </button>
          </li>
        </ul>
      </aside>

      <section>
        <RouterView v-slot="{ Component }">
          <transition name="fade" mode="out-in">
            <component :is="Component" />
          </transition>
        </RouterView>
      </section>
    </div>
  </div>
</template>
