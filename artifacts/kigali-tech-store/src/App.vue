<script setup lang="ts">
import { RouterView } from "vue-router";
import AppHeader from "@/components/AppHeader.vue";
import AppFooter from "@/components/AppFooter.vue";
import ToastStack from "@/components/ToastStack.vue";
</script>

<template>
  <AppHeader />
  <main class="flex-1">
    <RouterView v-slot="{ Component, route }">
      <transition name="page" mode="out-in">
        <component :is="Component" :key="route.fullPath" />
      </transition>
    </RouterView>
  </main>
  <AppFooter />
  <ToastStack />
</template>
