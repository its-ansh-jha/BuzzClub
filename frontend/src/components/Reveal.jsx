import React from "react";
import { motion, useReducedMotion } from "framer-motion";
export default function Reveal({
  children,
  delay = 0,
  y = 24,
  className = "",
}) {
  const reduced = useReducedMotion() || typeof window === "undefined";
  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px 80px 0px" }}
      transition={{
        duration: reduced ? 0 : 0.65,
        delay: reduced ? 0 : Math.min(delay, 0.24),
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
