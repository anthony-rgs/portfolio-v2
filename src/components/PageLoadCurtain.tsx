import { motion } from "framer-motion";

// Every page starts already fully covered (no cover-in animation) and only
// plays the reveal. Mount with `key={location.pathname}` so a fresh instance
// appears in the same render as the new route's content — avoids a flash of
// the destination page peeking through before the curtain catches up.
// The hold is a transition delay and the move a full `transform` string, so
// both run on the compositor: the destination page mounting underneath can't
// stutter the reveal.
const REVEAL_TRANSITION = {
  delay: 0.05,
  duration: 0.6,
  ease: [0.76, 0, 0.24, 1] as const,
};

export function PageLoadCurtain() {
  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-9999 bg-black will-change-transform"
      initial={{ transform: "translateY(0%)" }}
      animate={{ transform: "translateY(100%)" }}
      transition={REVEAL_TRANSITION}
    />
  );
}
