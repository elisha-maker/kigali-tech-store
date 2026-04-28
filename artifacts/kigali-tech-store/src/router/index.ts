import {
  createRouter,
  createWebHistory,
  type RouteLocationNormalized,
} from "vue-router";
import { useAuthStore } from "@/stores/auth";

const base = (import.meta.env.BASE_URL || "/").replace(/\/+$/, "/") || "/";

const router = createRouter({
  history: createWebHistory(base),
  scrollBehavior(to, _from, savedPosition) {
    if (savedPosition) return savedPosition;
    if (to.hash) return { el: to.hash, behavior: "smooth" };
    return { top: 0, behavior: "smooth" };
  },
  routes: [
    {
      path: "/",
      name: "home",
      component: () => import("@/views/HomeView.vue"),
      meta: { title: "Kigali Tech Store" },
    },
    {
      path: "/products",
      component: () => import("@/views/ProductsLayout.vue"),
      children: [
        {
          path: "",
          name: "products",
          component: () => import("@/views/ProductsList.vue"),
          meta: { title: "Shop all gadgets" },
        },
        {
          path: "category/:category",
          name: "products-category",
          component: () => import("@/views/ProductsList.vue"),
          props: true,
          meta: { title: "Shop by category" },
        },
        {
          path: ":id(\\d+)",
          name: "product-detail",
          component: () => import("@/views/ProductDetail.vue"),
          props: true,
          meta: { title: "Product details" },
        },
      ],
    },
    {
      path: "/cart",
      name: "cart",
      component: () => import("@/views/CartView.vue"),
      meta: { title: "Your cart" },
    },
    {
      path: "/wishlist",
      name: "wishlist",
      component: () => import("@/views/WishlistView.vue"),
      meta: { title: "Wishlist" },
    },
    {
      path: "/checkout",
      name: "checkout",
      component: () => import("@/views/CheckoutView.vue"),
      meta: { title: "Checkout", requiresAuth: true },
    },
    {
      path: "/order-success/:id",
      name: "order-success",
      component: () => import("@/views/OrderSuccessView.vue"),
      props: true,
      meta: { title: "Order confirmed" },
    },
    {
      path: "/profile",
      component: () => import("@/views/ProfileLayout.vue"),
      meta: { requiresAuth: true },
      children: [
        {
          path: "",
          redirect: { name: "profile-orders" },
        },
        {
          path: "orders",
          name: "profile-orders",
          component: () => import("@/views/ProfileOrders.vue"),
          meta: { title: "Your orders" },
        },
        {
          path: "wishlist",
          name: "profile-wishlist",
          component: () => import("@/views/ProfileWishlist.vue"),
          meta: { title: "Saved items" },
        },
        {
          path: "settings",
          name: "profile-settings",
          component: () => import("@/views/ProfileSettings.vue"),
          meta: { title: "Settings" },
        },
      ],
    },
    {
      path: "/login",
      name: "login",
      component: () => import("@/views/LoginView.vue"),
      meta: { title: "Sign in", guestOnly: true },
    },
    {
      path: "/register",
      name: "register",
      component: () => import("@/views/RegisterView.vue"),
      meta: { title: "Create your account", guestOnly: true },
    },
    {
      path: "/:pathMatch(.*)*",
      name: "not-found",
      component: () => import("@/views/NotFoundView.vue"),
      meta: { title: "Page not found" },
    },
  ],
});

router.beforeEach((to: RouteLocationNormalized) => {
  const auth = useAuthStore();
  if (to.meta.requiresAuth && !auth.isAuthenticated) {
    return {
      name: "login",
      query: { redirect: to.fullPath },
    };
  }
  if (to.meta.guestOnly && auth.isAuthenticated) {
    return { name: "home" };
  }
  return true;
});

router.afterEach((to) => {
  const title = (to.meta.title as string | undefined) || "Kigali Tech Store";
  document.title =
    to.name === "home" ? title : `${title} · Kigali Tech Store`;
});

export default router;
