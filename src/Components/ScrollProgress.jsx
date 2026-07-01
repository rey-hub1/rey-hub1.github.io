import { motion, useScroll, useSpring } from "framer-motion";

// Flat green scroll-position indicator across the top of the page.
// Matches the editorial-minimal system: single accent color, no gradient.
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 inset-x-0 z-[120] h-0.5 origin-left bg-accent"
    />
  );
}
