import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Icon } from "@iconify/react";
import { LOGO_URL, NAV_LINKS, CONTACT } from "../mock/mock";

const FORMSPREE_ENDPOINT = "https://formspree.io/f/xkjwnepd";
const PAGES = NAV_LINKS.filter((l) => l.path !== "/");

export default function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");
    setError("");
    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json", "Content-Type": "application/json" },
        body: JSON.stringify({ email, _subject: "Buzz Club newsletter signup" }),
      });
      if (!response.ok) throw new Error("Newsletter signup failed");
      setStatus("success");
      setEmail("");
      setTimeout(() => setStatus("idle"), 3000);
    } catch {
      setStatus("idle");
      setError("Please try again or email help@buzzclub.in.");
    }
  };

  const busy = status === "loading" || status === "success";

  return (
    <footer className="prisma-footer px-5 py-12 border-t border-[#242842] bg-[#0b0e19]">
      <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-8 text-xs">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-lg bg-black flex items-center justify-center overflow-hidden">
              <img src={LOGO_URL} alt="Buzz Club" className="w-full h-full object-contain" />
            </span>
            <b className="brand-wordmark">Buzz Club</b>
          </div>
          <p className="mt-4 text-[#a8abc0] leading-5 max-w-xs">
            A full-funnel agency for businesses ready to build enduring growth and capture market share.
          </p>
          <div className="mt-5 flex gap-4 text-[#a8abc0]">
            {CONTACT.socials.map((s) => (
              <a key={s.label} href={s.url} className="hover:text-[#ffc83d] transition-colors">
                {s.label}
              </a>
            ))}
          </div>
        </div>

        <div>
          <b className="text-[#f8f7ff] uppercase tracking-wider text-[10px]">Pages</b>
          <div className="mt-4 flex flex-col gap-2 text-[#a8abc0]">
            {PAGES.map((l) => (
              <Link key={l.path} to={l.path} className="hover:text-[#ffc83d] transition-colors">
                {l.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <b className="text-[#f8f7ff] uppercase tracking-wider text-[10px]">Get in touch</b>
          <div className="mt-4 flex flex-col gap-2 text-[#a8abc0]">
            <a href={`mailto:${CONTACT.emailGeneral}`} className="hover:text-[#ffc83d] transition-colors">
              {CONTACT.emailGeneral}
            </a>
            <a href={`mailto:${CONTACT.emailNew}`} className="hover:text-[#ffc83d] transition-colors">
              {CONTACT.emailNew}
            </a>
            <a href={`mailto:${CONTACT.emailPress}`} className="hover:text-[#ffc83d] transition-colors">
              {CONTACT.emailPress}
            </a>
            <a href={`mailto:${CONTACT.emailHelp}`} className="hover:text-[#ffc83d] transition-colors">
              {CONTACT.emailHelp}
            </a>
            <span>{CONTACT.phone}</span>
            <span className="leading-5 mt-1">
              {CONTACT.address.city}
            </span>
          </div>
        </div>

        <div>
          <b className="text-[#f8f7ff] uppercase tracking-wider text-[10px]">Stay in the loop</b>
          <p className="mt-2 text-[#a8abc0] mb-3">Subscribe to our newsletter for growth insights.</p>
          <form onSubmit={handleSubmit} className="flex relative">
            <input
              type="email"
              required
              placeholder="Your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={busy}
              className="min-h-11 w-full bg-[#05070f] border border-[#242842] rounded-l-lg px-3 text-xs focus:outline-none focus:ring-1 focus:ring-[#ffc83d] focus:border-[#ffc83d] disabled:opacity-60 text-[#f8f7ff]"
            />
            <button
              type="submit"
              disabled={busy}
              className="min-h-11 px-4 bg-[#ffc83d] text-white rounded-r-lg hover:bg-[#ffc83d]/90 transition-colors flex items-center justify-center disabled:opacity-80"
            >
              {status === "loading" ? (
                <Icon icon="lucide:loader-2" className="w-4 h-4 animate-spin" />
              ) : status === "success" ? (
                <Icon icon="lucide:check" className="w-4 h-4" />
              ) : (
                <Icon icon="lucide:arrow-right" className="w-4 h-4" />
              )}
            </button>
          </form>
          {status === "success" && (
            <p className="text-[#ffc83d] text-[10px] mt-2 animate-bcfade">Successfully subscribed!</p>
          )}
          {error && <p className="text-red-300 text-[10px] mt-2">{error}</p>}
        </div>
      </div>

      <div className="max-w-6xl mx-auto mt-12 pt-6 border-t border-[#242842]/50 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] text-[#a8abc0]">
        <p>© {new Date().getFullYear()} Buzz Club. All rights reserved.</p>
        <div className="flex gap-4">
          <Link to="/privacy-policy" className="hover:text-[#f8f7ff] transition-colors">Privacy Policy</Link>
          <Link to="/terms" className="hover:text-[#f8f7ff] transition-colors">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
}
