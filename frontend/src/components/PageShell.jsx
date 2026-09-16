import React from "react";
import { motion } from "framer-motion";

export default function PageShell({ children }) {
  return (
    <motion.main
      className="prisma-page"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.28, ease: [0.22, 0.61, 0.36, 1] }}
    >
      {children}
    </motion.main>
  );
}
