<script setup lang="ts">
import { reactive, ref } from "vue";
import { RouterLink, useRoute, useRouter } from "vue-router";
import AppIcon from "@/components/AppIcon.vue";
import { useAuthStore } from "@/stores/auth";
import { useToast } from "@/lib/toast";

const auth = useAuthStore();
const route = useRoute();
const router = useRouter();
const { success, error } = useToast();

const form = reactive({
  name: "",
  email: "",
  password: "",
  confirm: "",
  agree: false,
});

const submitting = ref(false);

async function submit() {
  if (form.name.trim().length < 2) {
    error("Please enter your full name.");
    return;
  }
  if (!form.email.includes("@")) {
    error("Please enter a valid email.");
    return;
  }
  if (form.password.length < 6) {
    error("Password must be at least 6 characters.");
    return;
  }
  if (form.password !== form.confirm) {
    error("Passwords do not match.");
    return;
  }
  if (!form.agree) {
    error("Please accept the terms to continue.");
    return;
  }
  submitting.value = true;
  try {
    await auth.register(form.name, form.email, form.password);
    success(`Welcome to Kigali Tech, ${form.name.split(" ")[0]}!`);
    const redirect = typeof route.query.redirect === "string" ? route.query.redirect : "/";
    router.push(redirect);
  } catch (e) {
    error(e instanceof Error ? e.message : "Sign up failed.");
  } finally {
    submitting.value = false;
  }
}
</script>

<template>
  <div class="grid min-h-[calc(100vh-200px)] items-stretch lg:grid-cols-2">
    <div
      class="relative hidden overflow-hidden bg-gradient-to-br from-rw-green-bright via-rw-green to-ink p-12 text-white lg:flex lg:flex-col lg:justify-between"
    >
      <div
        aria-hidden="true"
        class="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-rw-yellow/30 blur-3xl"
      />
      <div
        aria-hidden="true"
        class="absolute bottom-0 -left-24 h-72 w-72 rounded-full bg-rw-blue/30 blur-3xl"
      />
      <div class="relative">
        <RouterLink :to="{ name: 'home' }" class="inline-flex items-center gap-2.5">
          <span class="grid h-9 w-9 place-items-center rounded-xl bg-white/15 backdrop-blur ring-2 ring-rw-yellow/40">
            <span class="font-display text-sm font-bold">KT</span>
          </span>
          <span class="font-display text-lg font-bold">Kigali Tech Store</span>
        </RouterLink>
        <p class="mt-12 max-w-md font-display text-3xl font-bold leading-tight">
          Create your account.
          <br />Get next-day perks today.
        </p>
        <p class="mt-3 max-w-md text-white/80">
          Join the Tech Club and unlock free Kigali delivery, drop notifications, and warranty fast-track.
        </p>
      </div>
      <ul class="relative space-y-3 text-sm text-white/80">
        <li class="flex items-center gap-2"><AppIcon name="check" class="h-4 w-4 text-rw-yellow" /> 10% off your first order</li>
        <li class="flex items-center gap-2"><AppIcon name="check" class="h-4 w-4 text-rw-yellow" /> Priority warranty support</li>
        <li class="flex items-center gap-2"><AppIcon name="check" class="h-4 w-4 text-rw-yellow" /> Member-only weekend drops</li>
      </ul>
    </div>

    <div class="flex items-center justify-center px-4 py-14 sm:px-10">
      <div class="w-full max-w-md">
        <h1 class="font-display text-3xl font-bold tracking-tight text-ink">
          Create your account
        </h1>
        <p class="mt-2 text-sm text-ink/60">
          Already a member?
          <RouterLink
            :to="{ name: 'login', query: route.query }"
            class="font-semibold text-rw-blue-dark hover:underline"
          >Sign in</RouterLink>
        </p>

        <form class="mt-8 space-y-4" @submit.prevent="submit" novalidate>
          <label class="block text-sm">
            <span class="font-medium text-ink/80">Full name</span>
            <input
              v-model="form.name"
              type="text"
              autocomplete="name"
              required
              class="mt-1.5 w-full rounded-lg border border-line bg-paper px-3 py-2.5 text-sm kt-focus"
            />
          </label>
          <label class="block text-sm">
            <span class="font-medium text-ink/80">Email</span>
            <input
              v-model="form.email"
              type="email"
              autocomplete="email"
              required
              class="mt-1.5 w-full rounded-lg border border-line bg-paper px-3 py-2.5 text-sm kt-focus"
            />
          </label>
          <div class="grid gap-4 sm:grid-cols-2">
            <label class="block text-sm">
              <span class="font-medium text-ink/80">Password</span>
              <input
                v-model="form.password"
                type="password"
                autocomplete="new-password"
                required
                minlength="6"
                class="mt-1.5 w-full rounded-lg border border-line bg-paper px-3 py-2.5 text-sm kt-focus"
              />
            </label>
            <label class="block text-sm">
              <span class="font-medium text-ink/80">Confirm</span>
              <input
                v-model="form.confirm"
                type="password"
                autocomplete="new-password"
                required
                minlength="6"
                class="mt-1.5 w-full rounded-lg border border-line bg-paper px-3 py-2.5 text-sm kt-focus"
              />
            </label>
          </div>
          <label class="flex items-start gap-2 text-xs text-ink/70">
            <input v-model="form.agree" type="checkbox" class="mt-0.5 h-4 w-4 accent-rw-green-bright" />
            <span>
              I agree to the demo
              <a href="#" class="text-rw-blue-dark hover:underline">terms of service</a>
              and
              <a href="#" class="text-rw-blue-dark hover:underline">privacy policy</a>.
            </span>
          </label>

          <button
            type="submit"
            :disabled="submitting"
            class="inline-flex w-full items-center justify-center gap-2 rounded-full bg-rw-green-bright py-3 text-sm font-semibold text-white shadow-sm shadow-rw-green/30 transition hover:bg-rw-green disabled:opacity-70"
          >
            <span
              v-if="submitting"
              class="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white"
            />
            {{ submitting ? "Creating account…" : "Create account" }}
          </button>
        </form>
      </div>
    </div>
  </div>
</template>
