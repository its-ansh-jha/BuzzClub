import React, { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { motion, useScroll, useSpring, useMotionValueEvent } from "framer-motion";
import { NAV_LINKS } from "../mock/mock";

const links = NAV_LINKS.filter(
  (link) => link.path !== "/" && link.path !== "/contact",
);
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  useMotionValueEvent(scrollY, "change", value => setScrolled(value > 24));
  const { pathname } = useLocation();
  const toggle = useRef(null);
  useEffect(() => {
    setOpen(false);
  }, [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);
  return (
    <>
      <a className="studio-skip" href="#main-content">
        Skip to content
      </a>
      <header className={"studio-nav" + (scrolled ? " is-scrolled" : "")}>
        <motion.div className="studio-reading-progress" style={{ scaleX: progress }} aria-hidden="true" />
        <div className="studio-container studio-nav-inner">
          <Link className="studio-brand" to="/" aria-label="Buzz Club home">
            <img
              src="/brand/buzz-club-logo.jpg"
              alt=""
              width="40"
              height="40"
            />
            <span>
              BUZZ<span>CLUB®</span>
            </span>
          </Link>
          <nav className="studio-desktop-nav" aria-label="Main navigation">
            {links.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                aria-current={
                  pathname.startsWith(link.path) ? "page" : undefined
                }
              >
                {link.label}
                <span />
              </Link>
            ))}
          </nav>
          <div className="studio-nav-actions">
            <Link to="/contact" className="studio-nav-contact">
              Let’s talk <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
            <button
              ref={toggle}
              className="studio-menu-toggle"
              onClick={() => setOpen(!open)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="studio-mobile-menu"
            >
              {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
            </button>
          </div>
        </div>
        {open && (
          <nav
            id="studio-mobile-menu"
            className="studio-mobile-menu"
            aria-label="Mobile navigation"
          >
            <div className="studio-menu-eyebrow">A LITTLE LOOK AROUND</div>
            {[...links, { path: "/contact", label: "Let’s talk" }].map(
              (link, i) => (
                <Link
                  to={link.path}
                  key={link.path}
                  onClick={() => setOpen(false)}
                  aria-current={
                    pathname.startsWith(link.path) ? "page" : undefined
                  }
                >
                  <span>0{i + 1}</span>
                  {link.label}
                  <ArrowUpRight />
                </Link>
              ),
            )}
            <p>Independent minds. Collective impact.</p>
          </nav>
        )}
      </header>
    </>
  );
}
