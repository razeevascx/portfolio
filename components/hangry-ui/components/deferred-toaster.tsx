"use client";

import { lazy, useSyncExternalStore } from "react";
import { toastStore } from "./toast-store";

const Renderer = lazy(() => import("./toast").then(({ Toaster }) => ({ default: Toaster })));

export function Toaster() {
  const active = useSyncExternalStore(toastStore.subscribe, toastStore.hasShown, () => false);
  return active ? <Renderer /> : null;
}
