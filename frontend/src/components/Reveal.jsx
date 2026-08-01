import React from "react";
import { motion } from "framer-motion";

export default function Reveal({ children, delay = 0, y = 18, className = "" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      // positive bottom margin starts the reveal before the element scrolls into view
      viewport={{ once: true, margin: "0px 0px 140px 0px" }}
      transition={{ duration: 0.4, delay: Math.min(delay, 0.24), ease: [0.22, 0.61, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
