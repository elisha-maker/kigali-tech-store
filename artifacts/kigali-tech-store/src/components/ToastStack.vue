<script setup lang="ts">
import { useToast } from "@/lib/toast";
import { computed } from "vue";

const { state, dismiss } = useToast();
const toasts = computed(() => state.list);
</script>

<template>
  <div
    aria-live="polite"
    aria-atomic="true"
    class="pointer-events-none fixed top-20 right-4 z-[100] flex w-full max-w-sm flex-col gap-2"
  >
    <transition-group name="toast" tag="div" class="flex flex-col gap-2">
      <button
        v-for="t in toasts"
        :key="t.id"
        type="button"
        class="pointer-events-auto flex items-center gap-3 rounded-xl border border-line bg-paper px-4 py-3 text-left shadow-lg shadow-ink/5 transition hover:bg-cloud kt-focus"
        @click="dismiss(t.id)"
      >
        <span
          class="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-sm font-bold"
          :class="{
            'bg-rw-green-bright/15 text-rw-green-bright': t.variant === 'success',
            'bg-red-50 text-red-600': t.variant === 'error',
            'bg-rw-blue/10 text-rw-blue-dark': t.variant === 'default',
          }"
        >
          <span v-if="t.variant === 'success'">✓</span>
          <span v-else-if="t.variant === 'error'">!</span>
          <span v-else>i</span>
        </span>
        <span class="flex-1 text-sm font-medium text-ink">{{ t.message }}</span>
      </button>
    </transition-group>
  </div>
</template>
