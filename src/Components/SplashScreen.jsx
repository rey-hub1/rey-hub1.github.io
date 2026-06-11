import { motion } from "framer-motion";
import ShuffleText from "./ShuffleText";

export default function SplashScreen() {
  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-bg text-ink"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, ease: "easeInOut" }}
    >
      <ShuffleText
        text="REYNO NAWFAL"
        duration={900}
        className="font-display text-3xl md:text-5xl tracking-widest"
      />
      <div className="mt-6 w-40 h-[2px] bg-line overflow-hidden">
        <motion.div
          className="h-full bg-accent"
          initial={{ x: "-100%" }}
          animate={{ x: "100%" }}
          transition={{ duration: 1, ease: "easeInOut", repeat: Infinity }}
        />
      </div>
    </motion.div>
  );
}
