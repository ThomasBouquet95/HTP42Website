"use client";

import { useEffect, useState } from "react";

const STILL = "/art/hero-still.webp";
const LOOP = "/art/hero-loop.webp";

/**
 * The hero graphic below lg: people surface round the mark, join it, and leave
 * again, while others move round the mark itself.
 * A rendered loop from tools/art/loop.py, in the same materials and light as
 * the icons further down the page.
 *
 * The still is the loop's own first frame and weighs next to nothing, so it is
 * there with the page; the loop takes its place once it has arrived, on that
 * same frame, with no visible change. Desktops never download either, and
 * anyone who asked for less motion or less data keeps the still.
 *
 * An animated image rather than a video, because iOS will not start a video in
 * Low Power Mode and puts a play button on it instead.
 */
export function HeroLoop({ className = "" }: { className?: string }) {
  const [src, setSrc] = useState(STILL);

  useEffect(() => {
    const skip =
      window.matchMedia("(min-width: 64rem)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      (navigator as { connection?: { saveData?: boolean } }).connection
        ?.saveData;
    if (skip) return;
    let live = true;
    const loop = new Image();
    loop.onload = () => live && setSrc(LOOP);
    loop.src = LOOP;
    return () => {
      live = false;
    };
  }, []);

  return (
    <picture>
      <source
        media="(min-width: 64rem)"
        srcSet="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw=="
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt=""
        width={780}
        height={360}
        fetchPriority="high"
        className={className}
      />
    </picture>
  );
}
