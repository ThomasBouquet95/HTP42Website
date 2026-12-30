/**
 * A lit sphere, drawn in CSS.
 *
 * The site had no imagery at all. Every other block on the page was type, and
 * no amount of card edges or spacing fixes that: the reason a page like
 * ElevenLabs reads as designed is that roughly half of it is something to
 * look at. This is the smallest honest thing we can put there. We are a
 * consultancy, so we have no product to screenshot and no stock photograph
 * would be anything but filler; an abstract mark that is clearly ours is
 * better than a picture of a handshake.
 *
 * It is four stacked gradients rather than an image, so it is a few hundred
 * bytes, stays sharp at any size and any pixel ratio, and can be recoloured
 * per area from one pair of hex values:
 *
 *   1. the body, a radial gradient lit from the upper left,
 *   2. a wide specular highlight where the light falls,
 *   3. a tight catchlight inside it,
 *   4. a cool rim along the lower right, which is what stops it reading as a
 *      flat disc with a blob on it.
 *
 * The drift is a very slow translation of the highlight, not a rotation of
 * the whole thing. A sphere whose light source moves reads as alive; a
 * sphere that spins reads as a loading spinner. It stops under
 * prefers-reduced-motion with everything else, through the global rule.
 */
export function Orb({
  from,
  to,
  className = "",
  delay = 0,
}: {
  /** The lit side. */
  from: string;
  /** The shadowed side. */
  to: string;
  className?: string;
  /** Seconds, so a row of orbs does not breathe in unison. */
  delay?: number;
}) {
  return (
    <span
      className={`orb ${className}`}
      style={
        {
          "--orb-from": from,
          "--orb-to": to,
          animationDelay: `${delay}s`,
        } as React.CSSProperties
      }
      aria-hidden="true"
    />
  );
}

/** The four expertise areas, in order. Cool throughout: the site has one
 *  accent colour and this is a family around it, not a second palette. */
export const ORB_COLOURS: ReadonlyArray<{ from: string; to: string }> = [
  { from: "#8ecbff", to: "#1450c8" },
  { from: "#7fe3d6", to: "#0d5f8f" },
  { from: "#a3abff", to: "#2a2a86" },
  { from: "#9fc0e8", to: "#243d66" },
];
