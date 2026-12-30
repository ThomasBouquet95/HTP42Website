"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";

/**
 * The keyboard and ARIA half of a tab set, with no opinion on what it looks
 * like. Arrow keys move and select, Home and End jump, and only the selected
 * tab is in the page's tab order.
 */
export function useTabs(count: number) {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const id = useId();

  const onKeyDown = (e: KeyboardEvent) => {
    const to = {
      ArrowRight: (active + 1) % count,
      ArrowLeft: (active - 1 + count) % count,
      Home: 0,
      End: count - 1,
    }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    setActive(to);
    refs.current[to]?.focus();
  };

  return {
    active,
    tab: (i: number) => ({
      ref: (el: HTMLButtonElement | null) => {
        refs.current[i] = el;
      },
      type: "button" as const,
      role: "tab",
      id: `${id}-tab-${i}`,
      "aria-selected": active === i,
      "aria-controls": `${id}-panel-${i}`,
      tabIndex: active === i ? 0 : -1,
      onClick: () => setActive(i),
      onKeyDown,
    }),
    panel: (i: number) => ({
      role: "tabpanel",
      id: `${id}-panel-${i}`,
      "aria-labelledby": `${id}-tab-${i}`,
    }),
  };
}
