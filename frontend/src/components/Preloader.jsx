import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { LOGO_URL } from "../mock/mock";

export default function Preloader({ onDone }) {
  const [phase, setPhase] = useState("in"); // in -> out -> gone
  const startRef = useRef(null);

  useEffect(() => {
    let raf;
    const step = (t) => {
      if (!startRef.current) startRef.current = t;
      const elapsed = t - startRef.current;
      if (elapsed >= 2500 && phase !== "gone") {
        setPhase("gone");
        onDone && onDone();
        return;
      }
      if (elapsed >= 1600 && phase === "in") {
        setPhase("out");
      }
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase]);

  if (phase === "gone") return null;

  return (
    <motion.div
      initial={{ y: 0 }}
      animate={{ y: phase === "out" ? "-100%" : 0 }}
      transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
      className="fixed inset-0 z-[9997] flex flex-col items-center justify-center bg-[#05070f]"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="flex items-center gap-3"
      >
        <img src={LOGO_URL} alt="Buzz Club" className="h-14 w-14 rounded-md object-contain" />
        <div className="font-display text-3xl tracking-tight">Buzz Club</div>
      </motion.div>

      <div className="mt-10 w-64 h-[2px] bg-white/10 overflow-hidden rounded-full">
        <motion.div
          className="h-full bg-[#ffc83d]"
          initial={{ width: "0%" }}
          animate={{ width: "100%" }}
          transition={{ duration: 1.4, ease: [0.65, 0, 0.35, 1] }}
        />
      </div>
      <div className="mt-4 text-xs tracking-[0.3em] uppercase text-white/50">
        Loading
      </div>
    </motion.div>
  );
}
