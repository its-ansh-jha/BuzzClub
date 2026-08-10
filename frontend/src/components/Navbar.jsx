import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Icon } from "@iconify/react";
import { motion } from "framer-motion";
import { LOGO_URL, NAV_LINKS } from "../mock/mock";

const HOME_SECTIONS = [
  { id: "approach", label: "Approach" },
  { id: "results", label: "Results" },
  { id: "faq", label: "FAQ" },
];

const PAGES = NAV_LINKS.filter((l) => l.path !== "/" && l.path !== "/contact");

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const isHome = pathname === "/";

  useEffect(() => setOpen(false), [pathname]);

  const scrollTo = (e, id) => {
    e.preventDefault();
    setOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <motion.header
      className="px-5 py-4 sm:py-5 border-b border-[#242842] sticky top-0 bg-[#05070f]/85 backdrop-blur-md z-40"
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group">
          <span className="w-10 h-10 rounded-xl bg-black flex items-center justify-center overflow-hidden transition-transform duration-300 group-hover:scale-105">
            <img src={LOGO_URL} alt="Buzz Club" className="w-full h-full object-contain" />
          </span>
          <span className="brand-wordmark">Buzz Club</span>
        </Link>

        <nav className="hidden lg:flex items-center gap-6 text-xs text-[#a8abc0] font-medium">
          {PAGES.map((l) => (
            <Link
              key={l.path}
              to={l.path}
              className={
                pathname.startsWith(l.path)
                  ? "text-[#f8f7ff] transition-colors"
                  : "hover:text-[#f8f7ff] transition-colors"
              }
            >
              {l.label}
            </Link>
          ))}
          {isHome && (
            <>
              <span className="w-px h-4 bg-[#242842]" />
              <a href="#approach" onClick={(e) => scrollTo(e, "approach")} className="hover:text-[#f8f7ff] transition-colors">Approach</a>
              <a href="#faq" onClick={(e) => scrollTo(e, "faq")} className="hover:text-[#f8f7ff] transition-colors">FAQ</a>
            </>
          )}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            to="/contact"
            className="hidden sm:inline-flex min-h-11 px-4 sm:px-5 rounded-lg bg-[#f8f7ff] text-[#05070f] text-sm font-semibold hover:bg-white transition-all duration-300 hover:shadow-lg hover:shadow-white/20 items-center"
          >
            Get in touch
          </Link>
          <button
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden inline-flex items-center justify-center h-11 w-11 rounded-lg border border-[#242842] text-[#f8f7ff]"
            aria-label="Toggle menu"
          >
            <Icon icon={open ? "lucide:x" : "lucide:menu"} className="w-5 h-5" />
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden mt-4 pt-4 border-t border-[#242842] animate-bcfade">
          <div className="max-w-6xl mx-auto flex flex-col gap-1">
            {PAGES.map((l) => (
              <Link
                key={l.path}
                to={l.path}
                onClick={() => setOpen(false)}
                className="py-3 text-sm text-[#f8f7ff] hover:text-[#ffc83d] transition-colors"
              >
                {l.label}
              </Link>
            ))}
            {isHome && (
              <>
                <div className="h-px bg-[#242842] my-2" />
                {HOME_SECTIONS.map((l) => (
                  <a
                    key={l.id}
                    href={`#${l.id}`}
                    onClick={(e) => scrollTo(e, l.id)}
                    className="py-3 text-sm text-[#a8abc0] hover:text-[#f8f7ff] transition-colors"
                  >
                    {l.label}
                  </a>
                ))}
              </>
            )}
            <Link
              to="/contact"
              onClick={() => setOpen(false)}
              className="mt-3 min-h-11 rounded-lg bg-[#f8f7ff] text-[#05070f] text-sm font-semibold w-full sm:hidden flex items-center justify-center"
            >
              Get in touch
            </Link>
          </div>
        </div>
      )}
    </motion.header>
  );
}
