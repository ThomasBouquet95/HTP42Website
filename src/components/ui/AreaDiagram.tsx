/**
 * Four bespoke line diagrams, one per expertise area. Drawn on a shared field
 * so they read as a set rather than four icons. Accent strokes pick up the
 * brand blue on hover via `group`.
 *
 * On stroke weight: the field is 96 units wide but renders at 54px on the
 * homepage cards, so a stroke set in user units came out under a pixel there
 * and disappeared. The `diagram` class holds the stroke at a constant device
 * width instead, so these read the same at 40px as at 96px. The opacities are
 * set for contrast too: the previous base stroke measured 1.76:1 against
 * paper, well under the 3:1 that a meaningful graphic needs.
 */

type Props = { className?: string };

const S = {
  base: "stroke-ink/50 transition-colors duration-700 group-hover:stroke-ink/70",
  accent:
    "stroke-brand/75 transition-colors duration-700 group-hover:stroke-brand",
  fillAccent:
    "fill-brand/70 transition-all duration-700 group-hover:fill-brand",
  fillBase: "fill-ink/45 transition-all duration-700 group-hover:fill-ink/65",
};

function Field({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <svg
      viewBox="0 0 96 72"
      fill="none"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`diagram ${className ?? "h-[4.5rem] w-24"}`}
      aria-hidden="true"
      role="presentation"
    >
      {children}
    </svg>
  );
}

/** Clients: the brief arriving, and the team assembled against it. */
export function DiagramClients({ className }: Props) {
  return (
    <Field className={className}>
      <path d="M8 60h80" className={S.base} />
      {/* two buildings, so it reads as companies rather than one office */}
      <rect x="16" y="24" width="30" height="36" rx="2" className={S.base} />
      <rect x="54" y="12" width="28" height="48" rx="2" className={S.accent} />
      {[32, 44].map((y) => (
        <rect
          key={y}
          x="24"
          y={y}
          width="7"
          height="7"
          rx="1"
          className={S.base}
        />
      ))}
      {[20, 32, 44].map((y) => (
        <rect
          key={y}
          x="62"
          y={y}
          width="7"
          height="7"
          rx="1"
          className={S.accent}
        />
      ))}
      <rect x="33" y="47" width="7" height="13" rx="1" className={S.base} />
    </Field>
  );
}

/** For senior leaders: one person, and the trust they can vouch with. */
export function DiagramLeaders({ className }: Props) {
  return (
    <Field className={className}>
      <circle cx="28" cy="24" r="9.5" className={S.base} />
      <path d="M12 53 C 12 40, 44 40, 44 53" className={S.base} />
      {/* the trust mark: a shield, which reads as vouched where a bare tick
          only reads as done */}
      <path
        d="M57 25 L71 18 L85 25 V40 C85 50, 78 56, 71 59 C64 56, 57 50, 57 40 Z"
        className={S.accent}
      />
      <path d="M65 38l4.5 4.5 8.5-10" className={S.accent} />
    </Field>
  );
}

/** For experts: the specialists themselves. */
export function DiagramExperts({ className }: Props) {
  return (
    <Field className={className}>
      <circle cx="19" cy="27" r="7.5" className={S.base} />
      <path d="M6 52 C 6 42, 30 42, 30 52" className={S.base} />
      <circle cx="77" cy="27" r="7.5" className={S.base} />
      <path d="M66 52 C 66 42, 90 42, 90 52" className={S.base} />
      {/* the one matched to the brief */}
      <circle cx="48" cy="22" r="10" className={S.accent} />
      <path d="M34 55 C 34 40, 62 40, 62 55" className={S.accent} />
    </Field>
  );
}


export const audienceDiagrams = {
  clients: DiagramClients,
  leaders: DiagramLeaders,
  experts: DiagramExperts,
} as const;
