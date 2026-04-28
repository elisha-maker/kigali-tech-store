import { defineStore } from "pinia";
import type { User } from "@/types";

interface AuthState {
  user: User | null;
  token: string | null;
}

const STORAGE_KEY = "kts.auth";

function loadInitial(): AuthState {
  if (typeof window === "undefined") return { user: null, token: null };
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { user: null, token: null };
    const parsed = JSON.parse(raw) as AuthState;
    return parsed;
  } catch {
    return { user: null, token: null };
  }
}

function persist(state: AuthState) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    /* ignore */
  }
}

function fakeToken() {
  return (
    "kts_" + Math.random().toString(36).slice(2) + Date.now().toString(36)
  );
}

export const useAuthStore = defineStore("auth", {
  state: (): AuthState => loadInitial(),
  getters: {
    isAuthenticated: (s) => !!s.token && !!s.user,
    initials: (s) => {
      if (!s.user) return "";
      const parts = s.user.name.trim().split(/\s+/);
      return (parts[0]?.[0] || "") + (parts[1]?.[0] || "");
    },
  },
  actions: {
    login(email: string, _password: string, name?: string) {
      const cleanName = (name || email.split("@")[0] || "Customer")
        .replace(/[^a-z0-9 .'-]/gi, " ")
        .trim();
      this.user = {
        id: "u_" + Math.random().toString(36).slice(2, 10),
        name: cleanName.replace(/\b\w/g, (c) => c.toUpperCase()),
        email,
      };
      this.token = fakeToken();
      persist(this.$state);
    },
    register(name: string, email: string, password: string) {
      this.login(email, password, name);
    },
    updateProfile(patch: Partial<User>) {
      if (!this.user) return;
      this.user = { ...this.user, ...patch };
      persist(this.$state);
    },
    logout() {
      this.user = null;
      this.token = null;
      persist(this.$state);
    },
  },
});
