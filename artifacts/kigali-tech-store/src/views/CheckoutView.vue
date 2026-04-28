<script setup lang="ts">
import { computed, reactive, ref } from "vue";
import { RouterLink, useRouter } from "vue-router";
import AppIcon from "@/components/AppIcon.vue";
import { useCartStore } from "@/stores/cart";
import { useAuthStore } from "@/stores/auth";
import { useOrdersStore } from "@/stores/orders";
import { formatRwf } from "@/lib/format";
import { useToast } from "@/lib/toast";

const router = useRouter();
const cart = useCartStore();
const auth = useAuthStore();
const orders = useOrdersStore();
const { success, error } = useToast();

const form = reactive({
  fullName: auth.user?.name || "",
  email: auth.user?.email || "",
  phone: "",
  address: "",
  city: "Kigali",
  district: "Nyarugenge",
  notes: "",
  payment: "card" as "card" | "momo" | "airtel",
  cardNumber: "",
  cardExpiry: "",
  cardCvc: "",
  momoNumber: "",
});

const submitting = ref(false);

const districts = ["Nyarugenge", "Gasabo", "Kicukiro"];

const formattedCardNumber = computed({
  get: () => form.cardNumber,
  set: (val: string) => {
    form.cardNumber = val
      .replace(/\D/g, "")
      .slice(0, 16)
      .replace(/(\d{4})(?=\d)/g, "$1 ");
  },
});

const formattedExpiry = computed({
  get: () => form.cardExpiry,
  set: (val: string) => {
    const digits = val.replace(/\D/g, "").slice(0, 4);
    form.cardExpiry =
      digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits;
  },
});

function validate(): string | null {
  if (cart.items.length === 0) return "Your cart is empty.";
  if (!form.fullName.trim()) return "Please enter your full name.";
  if (!form.email.includes("@")) return "Please enter a valid email.";
  if (form.phone.replace(/\D/g, "").length < 9) return "Please enter a valid phone number.";
  if (!form.address.trim()) return "Please enter a delivery address.";
  if (form.payment === "card") {
    if (form.cardNumber.replace(/\s/g, "").length !== 16)
      return "Card number must be 16 digits.";
    if (!/^\d{2}\/\d{2}$/.test(form.cardExpiry))
      return "Expiry must be in MM/YY format.";
    if (form.cardCvc.length < 3) return "CVC must be at least 3 digits.";
  } else {
    if (form.momoNumber.replace(/\D/g, "").length < 9)
      return "Mobile money number must be at least 9 digits.";
  }
  return null;
}

async function submitOrder() {
  const issue = validate();
  if (issue) {
    error(issue);
    return;
  }
  submitting.value = true;

  // Simulate Stripe / mobile money processing
  await new Promise((r) => setTimeout(r, 1300));

  const order = orders.addOrder({
    items: cart.items,
    subtotal: cart.subtotal,
    tax: cart.tax,
    shipping: cart.shipping,
    total: cart.total,
    customer: {
      name: form.fullName,
      email: form.email,
      phone: form.phone,
      address: form.address,
      city: form.city,
      district: form.district,
    },
    payment: {
      method: form.payment,
      last4:
        form.payment === "card"
          ? form.cardNumber.replace(/\s/g, "").slice(-4)
          : form.momoNumber.slice(-4),
    },
    userId: auth.user?.id,
  });

  cart.clear();
  submitting.value = false;
  success("Payment received! Your order is on its way.");
  router.push({ name: "order-success", params: { id: order.id } });
}
</script>

<template>
  <div class="mx-auto max-w-7xl px-4 py-10 sm:px-6">
    <h1 class="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
      Secure checkout
    </h1>
    <p class="mt-1 flex items-center gap-1.5 text-sm text-ink/60">
      <AppIcon name="lock" class="h-4 w-4 text-rw-green-bright" />
      Your information is encrypted in transit. This is a demo store.
    </p>

    <div
      v-if="cart.items.length === 0"
      class="mt-10 rounded-3xl border border-dashed border-line bg-paper p-10 text-center"
    >
      <p class="text-sm text-ink/70">Your cart is empty.</p>
      <RouterLink
        :to="{ name: 'products' }"
        class="mt-4 inline-flex items-center gap-2 rounded-full bg-rw-blue px-5 py-2 text-sm font-semibold text-white"
      >Browse products</RouterLink>
    </div>

    <form
      v-else
      class="mt-8 grid gap-8 lg:grid-cols-[1fr_360px]"
      novalidate
      @submit.prevent="submitOrder"
    >
      <div class="space-y-8">
        <!-- Contact -->
        <fieldset class="space-y-4 rounded-2xl border border-line bg-paper p-6">
          <legend class="font-display text-lg font-bold text-ink">Contact</legend>
          <div class="grid gap-4 sm:grid-cols-2">
            <label class="block text-sm">
              <span class="font-medium text-ink/80">Full name</span>
              <input
                v-model="form.fullName"
                type="text"
                required
                class="mt-1.5 w-full rounded-lg border border-line bg-paper px-3 py-2.5 text-sm kt-focus"
              />
            </label>
            <label class="block text-sm">
              <span class="font-medium text-ink/80">Email</span>
              <input
                v-model="form.email"
                type="email"
                required
                class="mt-1.5 w-full rounded-lg border border-line bg-paper px-3 py-2.5 text-sm kt-focus"
              />
            </label>
            <label class="block text-sm">
              <span class="font-medium text-ink/80">Phone</span>
              <input
                v-model="form.phone"
                type="tel"
                required
                placeholder="+250 7…"
                class="mt-1.5 w-full rounded-lg border border-line bg-paper px-3 py-2.5 text-sm kt-focus"
              />
            </label>
            <label class="block text-sm">
              <span class="font-medium text-ink/80">City</span>
              <input
                v-model="form.city"
                type="text"
                disabled
                class="mt-1.5 w-full rounded-lg border border-line bg-cloud px-3 py-2.5 text-sm text-ink/60"
              />
            </label>
          </div>
        </fieldset>

        <!-- Shipping -->
        <fieldset class="space-y-4 rounded-2xl border border-line bg-paper p-6">
          <legend class="font-display text-lg font-bold text-ink">Delivery</legend>
          <label class="block text-sm">
            <span class="font-medium text-ink/80">Street / building</span>
            <input
              v-model="form.address"
              type="text"
              required
              placeholder="KG 11 Avenue, House 32"
              class="mt-1.5 w-full rounded-lg border border-line bg-paper px-3 py-2.5 text-sm kt-focus"
            />
          </label>
          <label class="block text-sm">
            <span class="font-medium text-ink/80">District</span>
            <select
              v-model="form.district"
              class="mt-1.5 w-full rounded-lg border border-line bg-paper px-3 py-2.5 text-sm kt-focus"
            >
              <option v-for="d in districts" :key="d" :value="d">{{ d }}</option>
            </select>
          </label>
          <label class="block text-sm">
            <span class="font-medium text-ink/80">Delivery notes (optional)</span>
            <textarea
              v-model="form.notes"
              rows="3"
              placeholder="Gate code, landmarks, etc."
              class="mt-1.5 w-full rounded-lg border border-line bg-paper px-3 py-2.5 text-sm kt-focus"
            />
          </label>
        </fieldset>

        <!-- Payment -->
        <fieldset class="space-y-4 rounded-2xl border border-line bg-paper p-6">
          <legend class="font-display text-lg font-bold text-ink">Payment</legend>

          <div class="grid gap-2 sm:grid-cols-3" role="radiogroup" aria-label="Payment method">
            <label
              v-for="method in [
                { v: 'card', label: 'Card', icon: 'credit-card' },
                { v: 'momo', label: 'MTN MoMo', icon: 'phone' },
                { v: 'airtel', label: 'Airtel Money', icon: 'phone' },
              ]"
              :key="method.v"
              class="flex cursor-pointer items-center gap-2 rounded-xl border-2 px-4 py-3 text-sm font-medium transition"
              :class="form.payment === method.v
                ? 'border-rw-blue bg-rw-blue/5 text-rw-blue-dark'
                : 'border-line bg-paper text-ink/70 hover:border-rw-blue/40'"
            >
              <input
                type="radio"
                class="sr-only"
                name="payment"
                :value="method.v"
                v-model="form.payment"
              />
              <AppIcon :name="method.icon as any" class="h-4 w-4" />
              {{ method.label }}
            </label>
          </div>

          <div v-if="form.payment === 'card'" class="grid gap-4 sm:grid-cols-2">
            <label class="block text-sm sm:col-span-2">
              <span class="font-medium text-ink/80">Card number</span>
              <input
                v-model="formattedCardNumber"
                type="text"
                inputmode="numeric"
                placeholder="4242 4242 4242 4242"
                class="mt-1.5 w-full rounded-lg border border-line bg-paper px-3 py-2.5 font-mono text-sm tracking-wider kt-focus"
              />
            </label>
            <label class="block text-sm">
              <span class="font-medium text-ink/80">Expiry (MM/YY)</span>
              <input
                v-model="formattedExpiry"
                type="text"
                inputmode="numeric"
                placeholder="08/29"
                class="mt-1.5 w-full rounded-lg border border-line bg-paper px-3 py-2.5 font-mono text-sm kt-focus"
              />
            </label>
            <label class="block text-sm">
              <span class="font-medium text-ink/80">CVC</span>
              <input
                v-model="form.cardCvc"
                type="text"
                inputmode="numeric"
                maxlength="4"
                placeholder="123"
                class="mt-1.5 w-full rounded-lg border border-line bg-paper px-3 py-2.5 font-mono text-sm kt-focus"
              />
            </label>
          </div>

          <div v-else>
            <label class="block text-sm">
              <span class="font-medium text-ink/80">{{ form.payment === 'momo' ? 'MoMo number' : 'Airtel number' }}</span>
              <input
                v-model="form.momoNumber"
                type="tel"
                placeholder="07X XXX XXXX"
                class="mt-1.5 w-full rounded-lg border border-line bg-paper px-3 py-2.5 text-sm kt-focus"
              />
            </label>
            <p class="mt-2 text-xs text-ink/60">
              You'll receive a USSD prompt on your phone to confirm the payment.
            </p>
          </div>
        </fieldset>
      </div>

      <!-- Summary -->
      <aside class="self-start rounded-2xl border border-line bg-paper p-6 lg:sticky lg:top-28">
        <h2 class="font-display text-lg font-bold text-ink">Order summary</h2>
        <ul class="mt-4 space-y-3 text-sm">
          <li
            v-for="item in cart.items"
            :key="item.id"
            class="flex items-start gap-3"
          >
            <div class="relative h-12 w-12 shrink-0 rounded-lg bg-cloud p-1.5">
              <img
                :src="item.image"
                :alt="item.title"
                class="h-full w-full object-contain mix-blend-multiply"
              />
              <span
                class="absolute -right-1.5 -top-1.5 grid h-5 w-5 place-items-center rounded-full bg-ink text-[10px] font-bold text-white"
              >{{ item.quantity }}</span>
            </div>
            <div class="min-w-0 flex-1">
              <p class="line-clamp-1 text-xs font-medium text-ink">{{ item.title }}</p>
              <p class="text-xs text-ink/50">{{ formatRwf(item.priceRwf) }} each</p>
            </div>
            <p class="text-sm font-semibold text-ink">
              {{ formatRwf(item.priceRwf * item.quantity) }}
            </p>
          </li>
        </ul>

        <div class="my-4 h-px bg-line" />
        <dl class="space-y-2 text-sm">
          <div class="flex justify-between">
            <dt class="text-ink/60">Subtotal</dt>
            <dd class="font-medium text-ink">{{ formatRwf(cart.subtotal) }}</dd>
          </div>
          <div class="flex justify-between">
            <dt class="text-ink/60">VAT (18%)</dt>
            <dd class="font-medium text-ink">{{ formatRwf(cart.tax) }}</dd>
          </div>
          <div class="flex justify-between">
            <dt class="text-ink/60">Delivery</dt>
            <dd class="font-medium text-ink">
              <span v-if="cart.shipping === 0" class="text-rw-green-bright">Free</span>
              <span v-else>{{ formatRwf(cart.shipping) }}</span>
            </dd>
          </div>
          <div class="flex items-baseline justify-between pt-2">
            <dt class="text-sm font-semibold text-ink">Total</dt>
            <dd class="font-display text-2xl font-bold text-ink">
              {{ formatRwf(cart.total) }}
            </dd>
          </div>
        </dl>

        <button
          type="submit"
          :disabled="submitting"
          class="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-rw-blue py-3 text-sm font-semibold text-white shadow-sm shadow-rw-blue/30 transition hover:bg-rw-blue-dark disabled:opacity-70"
        >
          <span
            v-if="submitting"
            class="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white"
          />
          <AppIcon v-else name="lock" class="h-4 w-4" />
          {{ submitting ? "Processing…" : `Pay ${formatRwf(cart.total)}` }}
        </button>

        <p class="mt-3 text-[11px] text-ink/50">
          By placing this order you agree to our terms and demo refund policy.
        </p>
      </aside>
    </form>
  </div>
</template>
