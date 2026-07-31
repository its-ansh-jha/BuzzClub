import React from "react";
import { motion } from "framer-motion";

export default function PageShell({ children }) {
  return (
    <motion.main
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.5, ease: [0.22, 0.61, 0.36, 1] }}
      className="pt-24"
    >
      {children}
    </motion.main>
  );
}
