import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Icon } from "@iconify/react";
import { motion } from "framer-motion";
const HOME_LINKS = [
  { label: "Our story", path: "/about" },
  { label: "Collective", path: "/careers" },
  { label: "Workshops", path: "/services" },
  { label: "Programs", path: "/work" },
  { label: "Inquiries", path: "/contact" },
];

function CinematicNavigation({ open, setOpen }) {
  return (
    <motion.header
      className="cinematic-nav-shell"
      initial={{ opacity: 0, y: -18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <div className="cinematic-nav">
        <Link to="/" className="cinematic-nav__brand" onClick={() => setOpen(false)}>
          <span className="cinematic-nav__wordmark">Buzz Club<sup>®</sup></span>
        </Link>

        <nav className="cinematic-nav__links" aria-label="Primary navigation">
          {HOME_LINKS.map((link) => (
            <Link key={link.path} to={link.path} onClick={() => setOpen(false)}>
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="cinematic-nav__actions">
          <Link to="/contact" className="cinematic-nav__cta" onClick={() => setOpen(false)}>Start a conversation <Icon icon="lucide:arrow-up-right" /></Link>
          <button
            type="button"
            className="cinematic-nav__menu"
            onClick={() => setOpen((value) => !value)}
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
          >
            <Icon icon={open ? "lucide:x" : "lucide:menu"} />
          </button>
        </div>
      </div>

      {open && (
        <div className="cinematic-nav__mobile">
          {HOME_LINKS.map((link) => (
            <Link key={link.path} to={link.path} onClick={() => setOpen(false)}>{link.label}</Link>
          ))}
        </div>
      )}
    </motion.header>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => setOpen(false), [pathname]);

  return <CinematicNavigation open={open} setOpen={setOpen} />;
}
