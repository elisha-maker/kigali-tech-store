import { reactive } from "vue";

export type ToastVariant = "default" | "success" | "error";

export interface Toast {
  id: number;
  message: string;
  variant: ToastVariant;
}

interface ToastState {
  list: Toast[];
}

const state = reactive<ToastState>({ list: [] });
let nextId = 1;

function push(message: string, variant: ToastVariant = "default", ttl = 2400) {
  const id = nextId++;
  state.list.push({ id, message, variant });
  setTimeout(() => {
    const i = state.list.findIndex((t) => t.id === id);
    if (i !== -1) state.list.splice(i, 1);
  }, ttl);
}

export function useToast() {
  return {
    state,
    toast: (msg: string) => push(msg, "default"),
    success: (msg: string) => push(msg, "success"),
    error: (msg: string) => push(msg, "error"),
    dismiss: (id: number) => {
      const i = state.list.findIndex((t) => t.id === id);
      if (i !== -1) state.list.splice(i, 1);
    },
  };
}
