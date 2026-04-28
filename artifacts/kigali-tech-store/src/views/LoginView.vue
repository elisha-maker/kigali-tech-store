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
  email: "",
  password: "",
  remember: true,
});

const submitting = ref(false);
const showPassword = ref(false);

async function submit() {
  if (!form.email.includes("@")) {
    error("Please enter a valid email.");
    return;
  }
  if (form.password.length < 6) {
    error("Password must be at least 6 characters.");
    return;
  }
  submitting.value = true;
  try {
    await auth.login(form.email, form.password);
    success(`Welcome back, ${auth.user?.name?.split(" ")[0] || "friend"}!`);
    const redirect = typeof route.query.redirect === "string" ? route.query.redirect : "/";
    router.push(redirect);
  } catch (e) {
    error(e instanceof Error ? e.message : "Sign in failed.");
  } finally {
    submitting.value = false;
  }
}

function fillDemo() {
  form.email = "demo@kigalitech.rw";
  form.password = "kigali123";
}
</script>

<template>
  <div class="grid min-h-[calc(100vh-200px)] items-stretch lg:grid-cols-2">
    <!-- Left brand panel -->
    <div
      class="relative hidden overflow-hidden bg-gradient-to-br from-rw-blue via-rw-blue-dark to-ink p-12 text-white lg:flex lg:flex-col lg:justify-between"
    >
      <div
        aria-hidden="true"
        class="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-rw-yellow/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        class="absolute bottom-0 -left-24 h-72 w-72 rounded-full bg-rw-green-bright/30 blur-3xl"
      />
      <div class="relative">
        <RouterLink :to="{ name: 'home' }" class="inline-flex items-center gap-2.5">
          <span
            class="grid h-9 w-9 place-items-center rounded-xl bg-white/15 backdrop-blur ring-2 ring-rw-yellow/40"
          >
            <span class="font-display text-sm font-bold">KT</span>
          </span>
          <span class="font-display text-lg font-bold">Kigali Tech Store</span>
        </RouterLink>
        <p class="mt-12 max-w-md font-display text-3xl font-bold leading-tight">
          Welcome back. Pick up where you left off.
        </p>
        <p class="mt-3 max-w-md text-white/75">
          Your saved cart, order history, and Tech Club perks are waiting.
        </p>
      </div>
      <ul class="relative space-y-3 text-sm text-white/80">
        <li class="flex items-center gap-2"><AppIcon name="check" class="h-4 w-4 text-rw-yellow" /> Faster Kigali checkout</li>
        <li class="flex items-center gap-2"><AppIcon name="check" class="h-4 w-4 text-rw-yellow" /> Track every order in real time</li>
        <li class="flex items-center gap-2"><AppIcon name="check" class="h-4 w-4 text-rw-yellow" /> Sync wishlists across devices</li>
      </ul>
    </div>

    <!-- Right form -->
    <div class="flex items-center justify-center px-4 py-14 sm:px-10">
      <div class="w-full max-w-md">
        <h1 class="font-display text-3xl font-bold tracking-tight text-ink">
          Sign in
        </h1>
        <p class="mt-2 text-sm text-ink/60">
          New here?
          <RouterLink
            :to="{ name: 'register', query: route.query }"
            class="font-semibold text-rw-blue-dark hover:underline"
          >Create an account</RouterLink>
        </p>

        <form class="mt-8 space-y-4" @submit.prevent="submit" novalidate>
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

          <label class="block text-sm">
            <span class="flex items-center justify-between font-medium text-ink/80">
              <span>Password</span>
              <button
                type="button"
                class="text-xs font-semibold text-rw-blue-dark hover:underline"
                @click="showPassword = !showPassword"
              >{{ showPassword ? "Hide" : "Show" }}</button>
            </span>
            <input
              v-model="form.password"
              :type="showPassword ? 'text' : 'password'"
              autocomplete="current-password"
              required
              class="mt-1.5 w-full rounded-lg border border-line bg-paper px-3 py-2.5 text-sm kt-focus"
            />
          </label>

          <div class="flex items-center justify-between text-sm">
            <label class="flex items-center gap-2 text-ink/70">
              <input v-model="form.remember" type="checkbox" class="h-4 w-4 accent-rw-blue" />
              Remember me
            </label>
            <a href="#" class="text-rw-blue-dark hover:underline">Forgot password?</a>
          </div>

          <button
            type="submit"
            :disabled="submitting"
            class="inline-flex w-full items-center justify-center gap-2 rounded-full bg-rw-blue py-3 text-sm font-semibold text-white shadow-sm shadow-rw-blue/30 transition hover:bg-rw-blue-dark disabled:opacity-70"
          >
            <span
              v-if="submitting"
              class="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white"
            />
            {{ submitting ? "Signing in…" : "Sign in" }}
          </button>

          <button
            type="button"
            class="w-full rounded-full border border-dashed border-line bg-cloud/40 py-2.5 text-xs font-semibold text-ink/70 hover:bg-cloud"
            @click="fillDemo"
          >
            Use demo credentials
          </button>
        </form>

        <p class="mt-8 text-center text-xs text-ink/50">
          By continuing you agree to our demo terms of service.
        </p>
      </div>
    </div>
  </div>
</template>
