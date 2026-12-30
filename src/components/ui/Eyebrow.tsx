import type { ReactNode } from "react";

/**
 * The section label.
 *
 * It used to be a hairline dash, an index and a tracked uppercase word lying
 * loose on the page. As a chip it is one object instead of three, it holds
 * its own small amount of colour, and it gives the eye a fixed shape to find
 * at the top of every section rather than a line it has to resolve into a
 * label. Attio and ElevenLabs both open a section this way, and the reason is
 * the same: a section opener should be recognisable before it is legible.
 *
 * The index stays inside the chip, separated by a hairline rather than a
 * space, so the numbering that runs down the page is not lost.
 */
export function Eyebrow({
  children,
  index,
  onDark = false,
  className = "",
}: {
  children: ReactNode;
  index?: string;
  onDark?: boolean;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-stretch overflow-hidden rounded-full ${
        onDark
          ? "bg-white/[0.07] text-azure ring-1 ring-white/12 ring-inset"
          : "bg-brand-soft/70 text-brand ring-1 ring-brand/12 ring-inset"
      } ${className}`}
    >
      {index && (
        <span
          className={`eyebrow tnum flex items-center border-r py-2 pr-2.5 pl-3 ${
            onDark
              ? "border-white/12 text-white/45"
              : "border-brand/15 text-brand/55"
          }`}
        >
          {index}
        </span>
      )}
      <span
        className={`eyebrow flex items-center py-2 pr-3.5 ${
          index ? "pl-2.5" : "pl-3.5"
        }`}
      >
        {children}
      </span>
    </span>
  );
}
