import React from "react";
import { motion, useReducedMotion } from "framer-motion";
export default function PageShell({ children, className = "" }) {
  const reduced = useReducedMotion() || typeof window === "undefined";
  return (
    <motion.main
      id="main-content"
      className={`studio-interior ${className}`}
      initial={reduced ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduced ? 0 : 0.25 }}
    >
      {children}
    </motion.main>
  );
}
