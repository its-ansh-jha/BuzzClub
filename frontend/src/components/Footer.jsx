import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { LOGO_URL, NAV_LINKS, CONTACT } from "../mock/mock";
import Marquee from "./Marquee";

export default function Footer() {
  return (
    <footer className="relative bg-[#08080A] border-t border-white/10 pt-24 overflow-hidden">
      <div className="absolute inset-x-0 -top-4 opacity-70">
        <Marquee items={["Let's make some noise", "Buzz worthy work", "Let's make some noise", "Buzz worthy work"]} size="lg" />
      </div>

      <div className="max-w-[1440px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 py-12">
          <div className="md:col-span-5">
            <Link to="/" className="flex items-center gap-3">
              <img src={LOGO_URL} alt="Buzz Club" className="h-11 w-11 rounded-md object-contain" />
              <span className="font-display text-2xl tracking-tight">Buzz Club</span>
            </Link>
            <p className="mt-6 max-w-md text-white/60 text-[15px] leading-relaxed">
              An independent creative studio building brands, campaigns and products that culture actually notices.
            </p>
            <Link to="/contact" className="inline-flex items-center gap-2 mt-6 text-[#F5C518] hover-underline">
              Start a project <ArrowUpRight size={16} />
            </Link>
          </div>

          <div className="md:col-span-3">
            <div className="eyebrow mb-4">Sitemap</div>
            <div className="flex flex-col gap-2">
              {NAV_LINKS.map((l) => (
                <Link key={l.path} to={l.path} className="text-white/80 hover:text-[#F5C518] transition-colors">
                  {l.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="md:col-span-2">
            <div className="eyebrow mb-4">Contact</div>
            <a href={`mailto:${CONTACT.emailGeneral}`} className="block text-white/80 hover:text-[#F5C518] transition-colors">
              {CONTACT.emailGeneral}
            </a>
            <a href={`mailto:${CONTACT.emailNew}`} className="block text-white/80 hover:text-[#F5C518] transition-colors mt-1">
              {CONTACT.emailNew}
            </a>
            <div className="text-white/60 text-sm mt-3">{CONTACT.phone}</div>
          </div>

          <div className="md:col-span-2">
            <div className="eyebrow mb-4">Follow</div>
            <div className="flex flex-col gap-2">
              {CONTACT.socials.map((s) => (
                <a key={s.label} href={s.url} className="text-white/80 hover:text-[#F5C518] transition-colors">
                  {s.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="divider" />

        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 py-8 text-sm text-white/50">
          <div>© {new Date().getFullYear()} Buzz Club Studio Ltd. All rights reserved.</div>
          <div className="flex items-center gap-6">
            <span>{CONTACT.address.city} — {CONTACT.address.lines[0]}</span>
            <span className="hidden md:inline">·</span>
            <span>{CONTACT.address2.city} — {CONTACT.address2.lines[0]}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
