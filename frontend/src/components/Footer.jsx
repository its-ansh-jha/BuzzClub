import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  ArrowUpRight, BookOpen, BriefcaseBusiness, Building2, Check,
  Layers, LayoutGrid, Loader2, MessageCircle, Users,
} from "lucide-react";
import { NAV_LINKS, CONTACT } from "../mock/mock";
import PrivacyNotice, { privacyNoticeVersion } from "./PrivacyNotice";

const footerLinks = [
  ...NAV_LINKS.filter(({ path }) => path !== "/"),
  { path: "/insights", label: "Insights" },
  { path: "/industries", label: "Industries" },
];

const footerIcons = {
  "/services": Layers,
  "/work": LayoutGrid,
  "/about": Users,
  "/careers": BriefcaseBusiness,
  "/contact": MessageCircle,
  "/insights": BookOpen,
  "/industries": Building2,
};

export default function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle");
  const submit = async (event) => {
    event.preventDefault();
    setStatus("loading");
    try {
      const response = await fetch("https://formspree.io/f/xkjwnepd", {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          consent: "newsletter",
          privacy_notice_version: privacyNoticeVersion,
          _subject: "Buzz Club newsletter signup",
        }),
      });
      if (!response.ok) throw new Error("Could not subscribe");
      setEmail("");
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };
  return (
    <footer className="studio-footer">
      <div className="studio-container">
        <div className="studio-footer-top">
          <div>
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
            <p>
              Independent minds. Collective impact.
              <br />A creative and marketing club for brands
              <br />
              ready to be impossible to ignore.
            </p>
            <div className="studio-footer-socials">
              {CONTACT.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {social.label}
                  <ArrowUpRight size={12} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
          <div>
            <h2>Take a look</h2>
            <nav className="studio-footer-links studio-footer-nav" aria-label="Footer navigation">
              {footerLinks.map(({ path, label }) => {
                const Icon = footerIcons[path] || ArrowUpRight;
                return (
                  <NavLink key={path} to={path}>
                    <span className="studio-footer-icon" aria-hidden="true">
                      <Icon size={16} strokeWidth={1.75} />
                    </span>
                    {label}
                  </NavLink>
                );
              })}
            </nav>
          </div>
          <div>
            <h2>Say something</h2>
            <div className="studio-footer-links">
              <a href={`mailto:${CONTACT.emailGeneral}`}>
                {CONTACT.emailGeneral}
              </a>
              <a href={`tel:${CONTACT.phone.replace(/\s/g, "")}`}>
                {CONTACT.phone}
              </a>
              <a href={`mailto:${CONTACT.emailPress}`}>{CONTACT.emailPress}</a>
              <p>
                {CONTACT.address.lines.join(", ")}
                <br />
                {CONTACT.address.city}
              </p>
            </div>
          </div>
          <div>
            <h2>A little more buzz</h2>
            <label htmlFor="footer-newsletter">
              Ideas and updates, in your inbox.
            </label>
            <PrivacyNotice purpose="newsletter" id="newsletter-privacy-notice" />
            <form onSubmit={submit}>
              <input
                id="footer-newsletter"
                type="email"
                autoComplete="email"
                placeholder="Your email address"
                required
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  if (status !== "loading") setStatus("idle");
                }}
                disabled={status === "loading"}
              />
              <button
                type="submit"
                style={{ width: "auto", paddingInline: "0.65rem", whiteSpace: "nowrap" }}
                disabled={status === "loading"}
                aria-label="Subscribe to newsletter"
                aria-describedby="newsletter-privacy-notice"
              >
                {status === "loading" ? (
                  <Loader2 className="animate-spin" size={18} />
                ) : status === "success" ? (
                  <Check size={18} />
                ) : (
                  "Subscribe"
                )}
              </button>
            </form>
            <p role="status" aria-live="polite">
              {status === "success"
                ? "You’re on the list. Thanks for joining."
                : status === "error"
                  ? "Please try again or email help@buzzclub.in."
                  : ""}
            </p>
          </div>
        </div>
        <div className="studio-footer-wordmark" aria-hidden="true">
          BUZZ CLUB®
        </div>
        <div className="studio-footer-bottom">
          <span>
            © {new Date().getFullYear()} Buzz Club. All rights reserved.
          </span>
          <span>BASED IN PATNA. THINKING BEYOND.</span>
          <div>
            <Link to="/privacy-policy">Privacy policy</Link>
            <button type="button" className="site-privacy-link" data-cookie-preferences>Cookie settings</button>
            <Link to="/terms">Terms</Link>
            <a href="#main-content">Back to top ↑</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
