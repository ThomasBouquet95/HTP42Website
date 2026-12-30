/**
 * The page frame: two hairlines running the full height of the viewport,
 * pinned to the edges of the content column.
 *
 * This is the one structural idea taken wholesale from Attio and ElevenLabs,
 * and it is the reason their pages read as drawn rather than stacked. A
 * section rule on its own is a divider between two blocks. The same rule with
 * verticals running past it is a cell in a lattice, and every section on the
 * page then belongs to the same drawing.
 *
 * Fixed, not absolute, so the verticals are continuous down the whole
 * document instead of restarting at each section and showing the joins. It is
 * behind everything (`-z-10` against a positioned page) and takes no pointer
 * events, so nothing on the page has to know it is there.
 *
 * On the dark bands the line colour is within a point or two of the ink
 * underneath it and simply disappears, which is the right answer: the lattice
 * is the light part of the page describing itself, and the dark bands are
 * meant to read as a break in it.
 */
export function Lattice() {
  return (
    <div
      className="pointer-events-none fixed inset-0 -z-10 flex justify-center"
      aria-hidden="true"
    >
      {/* The frame sits on the container's outer edge, not on the text
          column, so the rules read as the page's margin rather than as a
          border round the content. Inside 88rem they are at the viewport
          gutter; past it they pull in with the container. */}
      <div className="h-full w-full max-w-[88rem] border-x border-line" />
    </div>
  );
}
