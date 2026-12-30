"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from "framer-motion";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { useActiveSection } from "@/components/motion/useActiveSection";
import { nav, site } from "@/content/site";
import { copy } from "@/content/copy";

const EASE = [0.16, 1, 0.3, 1] as const;

/** The sections of the one page, in document order. The navigation also holds
 * one real page, which is not a section and is skipped here. */
const SECTIONS = nav
  .filter((item) => item.href.startsWith("/#"))
  .map((item) => item.href.slice(2));

/** True of a nav item that leaves the page rather than scrolling it. */
const isPage = (href: string) => !href.startsWith("/#");

/** Routes whose body is dark all the way down. The bar stays dark on these;
 *  everywhere else it turns to paper once the dark hero has scrolled past. */
const DARK_ROUTES = ["/openstudybuilder"];

export function Header() {
  const pathname = usePathname();
  const onePager = pathname === "/";
  // Off the one page there is no section to be in, so nothing is marked.
  const active = useActiveSection(onePager ? SECTIONS : []);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  const { scrollYProgress, scrollY } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 380,
    damping: 40,
    restDelta: 0.0005,
  });

  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 24));

  // Close the panel on navigation, and lock the page behind it.
  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Transparent over the dark hero, then frosted once the page moves: paper
  // over a light body, ink over a dark one.
  //
  // A permanently dark bar over a paper page is the single thing that made
  // this site look like a template. Both of the sites it is meant to sit
  // beside have a white header, and for a good reason: the bar should be the
  // quietest thing on the screen, and a band of near black across the top of
  // a warm white page is the loudest.
  const onDarkPage = DARK_ROUTES.some(
    (r) => pathname === r || pathname.startsWith(`${r}/`),
  );
  const frosted = scrolled;
  const light = frosted && !onDarkPage;
  const onDark = !light;

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-paper"
      >
        {copy.ui.skipToContent}
      </a>

      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-700 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] ${
          !frosted
            ? "border-b border-transparent bg-transparent"
            : light
              ? "border-b border-line bg-paper/92 backdrop-blur-xl backdrop-saturate-150"
              : "border-b border-white/10 bg-ink/70 backdrop-blur-xl backdrop-saturate-150"
        }`}
      >
        <div className="shell">
          <div className="flex h-16 items-center justify-between md:h-20">
            <Logo onDark={onDark} />

            <nav
              aria-label="Primary"
              className="hidden items-center gap-5 lg:flex xl:gap-8"
            >
              {nav.map((item) => {
                // A page is current when you are on it, a section once you
                // have scrolled into it. Both are never true at once, because
                // off the one page nothing is marked a section.
                const here = isPage(item.href)
                  ? pathname === item.href
                  : active === item.href.slice(2);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={here ? (isPage(item.href) ? "page" : "location") : undefined}
                    className={`link-nav text-sm font-medium tracking-[-0.008em] transition-colors duration-400 ${
                      here
                        ? onDark
                          ? "text-azure"
                          : "text-brand"
                        : onDark
                          ? "text-white/70 hover:text-white"
                          : "text-ink-400 hover:text-ink"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <div className="flex items-center gap-2">
              <Link
                href="/#contact"
                /* Seven nav items, the logo and this button do not fit a
                   1024 row. Between lg and xl the row is the navigation on its
                   own, where Contact is one of the items anyway; the button is
                   back at xl, and below lg it sits beside the menu button. */
                className={`hidden h-10 items-center rounded-full px-5 text-xs font-medium tracking-[-0.008em] transition-all duration-500 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] sm:inline-flex lg:hidden xl:inline-flex ${
                  onDark
                    ? "bg-white text-ink hover:bg-azure hover:text-white"
                    : "bg-ink text-white hover:bg-brand"
                }`}
              >
                {copy.ui.startConversation}
              </Link>

              <button
                type="button"
                onClick={() => setOpen(true)}
                aria-label="Open menu"
                aria-expanded={open}
                className={`inline-flex size-10 items-center justify-center rounded-full transition-colors duration-400 lg:hidden ${
                  onDark
                    ? "text-white hover:bg-white/10"
                    : "text-ink hover:bg-ink/[0.06]"
                }`}
              >
                <Menu className="size-5" strokeWidth={1.75} />
              </button>
            </div>
          </div>
        </div>

        {/* Reading progress — a single brand hairline along the header edge. */}
        <motion.div
          className="absolute inset-x-0 bottom-0 h-px origin-left bg-azure"
          style={{ scaleX: progress }}
          aria-hidden="true"
        />
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[60] bg-ink lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: EASE }}
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
          >
            <div className="shell flex h-16 items-center justify-between md:h-20">
              <Logo onDark />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="inline-flex size-10 items-center justify-center rounded-full text-white transition-colors hover:bg-white/10"
              >
                <X className="size-5" strokeWidth={1.75} />
              </button>
            </div>

            <div className="shell mt-10">
              <nav aria-label="Mobile" className="flex flex-col">
                {nav.map((item, i) => (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, y: 22 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.6,
                      delay: 0.08 + i * 0.055,
                      ease: EASE,
                    }}
                    className="border-b border-white/10"
                  >
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="flex items-baseline gap-4 py-5 text-2xl font-medium tracking-[-0.028em] text-white"
                    >
                      <span className="eyebrow tnum text-white/50">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      {item.label}
                    </Link>
                  </motion.div>
                ))}
              </nav>

              <motion.div
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.42, ease: EASE }}
                className="mt-12"
              >
                {/* The header CTA is hidden below 640px, so the panel carries it. */}
                <Link
                  href="/#contact"
                  onClick={() => setOpen(false)}
                  className="inline-flex h-12 items-center justify-center rounded-full bg-white px-6 text-sm font-medium tracking-[-0.008em] text-ink transition-colors duration-500 hover:bg-azure hover:text-white"
                >
                  {copy.ui.startConversation}
                </Link>

                <div className="mt-9">
                  <a
                    href={`mailto:${site.contact.email}`}
                    className="text-lg font-medium text-azure"
                  >
                    {site.contact.email}
                  </a>
                  <p className="mt-2 text-sm text-white/60">
                    {site.contact.hq}
                  </p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
