"use client";

import { useSyncExternalStore } from "react";

const noSubscribe = () => () => {};

/**
 * The current year. The built page says 2026; the browser swaps in the real year,
 * so a page built in December is still right in January.
 */
export function Year() {
  const year = useSyncExternalStore(noSubscribe, () => new Date().getFullYear(), () => 2026);
  return <>{year}</>;
}
