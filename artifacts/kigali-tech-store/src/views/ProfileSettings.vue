<script setup lang="ts">
import { reactive } from "vue";
import AppIcon from "@/components/AppIcon.vue";
import { useAuthStore } from "@/stores/auth";
import { useToast } from "@/lib/toast";

const auth = useAuthStore();
const { success } = useToast();

const form = reactive({
  name: auth.user?.name || "",
  email: auth.user?.email || "",
  newsletter: true,
  smsAlerts: false,
});

function save() {
  auth.updateProfile({ name: form.name, email: form.email });
  success("Account details updated");
}
</script>

<template>
  <div class="space-y-6">
    <div class="rounded-2xl border border-line bg-paper p-6">
      <h2 class="font-display text-xl font-bold text-ink">Account details</h2>
      <p class="mt-1 text-sm text-ink/60">
        Update the information used for delivery and receipts.
      </p>

      <form class="mt-6 grid gap-4 sm:grid-cols-2" @submit.prevent="save">
        <label class="block text-sm">
          <span class="font-medium text-ink/80">Full name</span>
          <input
            v-model="form.name"
            type="text"
            class="mt-1.5 w-full rounded-lg border border-line bg-paper px-3 py-2.5 text-sm kt-focus"
          />
        </label>
        <label class="block text-sm">
          <span class="font-medium text-ink/80">Email</span>
          <input
            v-model="form.email"
            type="email"
            class="mt-1.5 w-full rounded-lg border border-line bg-paper px-3 py-2.5 text-sm kt-focus"
          />
        </label>
        <div class="sm:col-span-2">
          <button
            type="submit"
            class="inline-flex items-center gap-2 rounded-full bg-rw-blue px-5 py-2.5 text-sm font-semibold text-white"
          >
            <AppIcon name="check" class="h-4 w-4" /> Save changes
          </button>
        </div>
      </form>
    </div>

    <div class="rounded-2xl border border-line bg-paper p-6">
      <h2 class="font-display text-xl font-bold text-ink">Notifications</h2>
      <p class="mt-1 text-sm text-ink/60">
        Choose how we keep you in the loop.
      </p>

      <div class="mt-5 space-y-3 text-sm">
        <label class="flex items-center justify-between rounded-xl border border-line p-3">
          <div>
            <p class="font-semibold text-ink">Email newsletter</p>
            <p class="text-xs text-ink/60">Drops, deals & member-only stock.</p>
          </div>
          <input v-model="form.newsletter" type="checkbox" class="h-5 w-5 accent-rw-blue" />
        </label>
        <label class="flex items-center justify-between rounded-xl border border-line p-3">
          <div>
            <p class="font-semibold text-ink">SMS / WhatsApp alerts</p>
            <p class="text-xs text-ink/60">Order tracking and delivery updates.</p>
          </div>
          <input v-model="form.smsAlerts" type="checkbox" class="h-5 w-5 accent-rw-blue" />
        </label>
      </div>
    </div>

    <div class="rounded-2xl border border-red-100 bg-red-50/40 p-6">
      <h2 class="font-display text-base font-bold text-red-700">Danger zone</h2>
      <p class="mt-1 text-sm text-red-700/80">
        Sign out of this device. Your saved cart and wishlist will remain on this browser.
      </p>
      <button
        type="button"
        class="mt-4 inline-flex items-center gap-2 rounded-full border border-red-200 bg-white px-5 py-2 text-sm font-semibold text-red-700 hover:bg-red-50"
        @click="auth.logout()"
      >
        <AppIcon name="logout" class="h-4 w-4" /> Sign out
      </button>
    </div>
  </div>
</template>
