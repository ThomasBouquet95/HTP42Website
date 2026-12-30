"use client";

import Image from "next/image";
import { Check } from "lucide-react";
import { useTabs } from "@/components/motion/useTabs";
import { audiences } from "@/content/audiences";

/** One rendered object per audience, in the order of the content. */
const ART = ["/art/clients.webp", "/art/leaders.webp", "/art/experts.webp"];

/**
 * The three sided proposition. A reader is one of the three, never all of
 * them, so they pick their side and get one argument at a readable size
 * instead of three set small next to each other.
 *
 * All three panels stay in the document and share a grid cell from lg up, so
 * switching does not move the page.
 */
export function ThreeSides() {
  const { active, tab, panel } = useTabs(audiences.length);

  return (
    <div className="stage overflow-hidden rounded-3xl p-3 sm:p-6">
      <div
        role="tablist"
        aria-label="Why the network works, from three sides"
        className="relative grid grid-cols-3 rounded-2xl bg-white/70 p-1"
      >
        <span
          className="absolute inset-y-1 left-1 w-[calc((100%-0.5rem)/3)] rounded-xl bg-brand transition-transform duration-500 [transition-timing-function:var(--ease-out-expo)]"
          style={{ transform: `translateX(${active * 100}%)` }}
          aria-hidden="true"
        />
        {audiences.map((audience, i) => (
          <button
            key={audience.index}
            {...tab(i)}
            className={`relative cursor-pointer rounded-xl px-1 py-3 text-xs leading-tight font-semibold tracking-[-0.012em] transition-colors duration-300 sm:text-base ${
              active === i ? "text-white" : "text-ink-600 hover:text-brand"
            }`}
          >
            <span className="max-sm:hidden">For </span>
            {audience.who}
          </button>
        ))}
      </div>

      <div className="mt-3 grid sm:mt-6">
        {audiences.map((audience, i) => (
          <article
            key={audience.index}
            {...panel(i)}
            className={`grid items-center gap-x-10 transition-opacity duration-500 [grid-area:1/1] lg:grid-cols-[minmax(0,2fr)_minmax(0,5fr)] ${
              active === i ? "opacity-100" : "invisible opacity-0 max-lg:hidden"
            }`}
          >
            <Image
              src={ART[i]}
              alt=""
              width={1200}
              height={1200}
              quality={92}
              sizes="(min-width: 1024px) 400px, 240px"
              className={`mx-auto my-3 w-32 sm:my-5 sm:w-40 transition-transform duration-700 [transition-timing-function:var(--ease-out-expo)] lg:w-64 ${
                active === i ? "scale-100" : "scale-90"
              }`}
            />

            <div className="rounded-2xl bg-white p-5 sm:p-10">
              <h4 className="max-w-[26ch] text-xl leading-[1.15] font-semibold tracking-[-0.026em] text-ink md:text-2xl">
                {audience.label}
              </h4>
              <p className="mt-4 max-w-[64ch] text-base leading-relaxed text-ink-400">
                {audience.problem}
              </p>

              <h5 className="mt-8 text-sm font-semibold text-brand">
                What changes
              </h5>
              <ul className="mt-3 grid sm:mt-4 sm:grid-cols-2 sm:gap-3">
                {audience.gains.map((gain) => (
                  <li
                    key={gain}
                    className="flex gap-3 border-t border-line py-3.5 text-sm sm:rounded-xl sm:border-0 sm:bg-paper-2 sm:p-5 leading-snug font-medium text-ink"
                  >
                    <span
                      className="grid size-5 shrink-0 place-items-center rounded-full bg-brand text-white"
                      aria-hidden="true"
                    >
                      <Check className="size-3" strokeWidth={3} />
                    </span>
                    {gain}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
