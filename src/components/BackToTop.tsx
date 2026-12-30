"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";
import { ArrowUp } from "lucide-react";
import { copy } from "@/content/copy";

/**
 * Appears once the reader is well past the first screen and takes them back to
 * the top. It sits bottom right, except on the OpenStudyBuilder page, where
 * the assistant already has that corner; on a phone the assistant is as wide
 * as the screen, so the button sits above it.
 */
export function BackToTop() {
  const [shown, setShown] = useState(false);
  const { scrollY } = useScroll();
  const left = usePathname().startsWith("/openstudybuilder");

  useMotionValueEvent(scrollY, "change", (y) =>
    setShown(y > window.innerHeight * 1.5),
  );

  return (
    <AnimatePresence>
      {shown && (
        <motion.button
          type="button"
          aria-label={copy.ui.backToTop}
          title={copy.ui.backToTop}
          onClick={() => window.scrollTo({ top: 0 })}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className={`group fixed bottom-5 z-40 grid size-12 cursor-pointer place-items-center rounded-full bg-brand text-white shadow-[0_10px_28px_-8px_rgba(10,30,90,0.55)] ring-1 ring-white/25 transition-colors duration-300 hover:bg-brand-dark md:bottom-7 ${
            left ? "left-5 max-md:bottom-37 md:left-7" : "right-5 md:right-7"
          }`}
        >
          <ArrowUp
            className="size-5 transition-transform duration-300 group-hover:-translate-y-0.5"
            strokeWidth={2}
            aria-hidden="true"
          />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
