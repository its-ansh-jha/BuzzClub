import React, { useState, useEffect, useRef } from "react";
import { Icon } from "@iconify/react";
import { LOGO_URL } from "../mock/mock";

// --- Sub-components ---

const ServiceCard = ({ image, title, description }) => (
  <article className="bg-[#0b0e19] border border-[#242842] rounded-xl overflow-hidden transition-all duration-300 hover:border-[#8b4dff]/50 hover:shadow-lg hover:shadow-[#8b4dff]/5 group">
    <div className="overflow-hidden h-44 bg-[#05070f]">
      <img
        src={image}
        alt={title}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
    </div>
    <div className="p-5 sm:p-6">
      <h3 className="font-heading font-semibold text-lg sm:text-xl text-[#f8f7ff] group-hover:text-[#8b4dff] transition-colors duration-300">
        {title}
      </h3>
      <p className="mt-2 text-sm text-[#a8abc0] leading-6">{description}</p>
    </div>
  </article>
);

const ContactModal = ({ isOpen, onClose }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setIsSuccess(true);
      // Save to localStorage (frontend-only mock)
      const store = JSON.parse(localStorage.getItem("buzz_leads") || "[]");
      store.push({ name, email, company, message, at: new Date().toISOString() });
      localStorage.setItem("buzz_leads", JSON.stringify(store));
      setTimeout(() => {
        setIsSuccess(false);
        setName("");
        setEmail("");
        setCompany("");
        setMessage("");
        onClose();
      }, 2000);
    }, 1200);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-[#05070f]/85 backdrop-blur-sm animate-bcfade">
      <div className="relative w-full max-w-lg bg-[#0b0e19] border border-[#242842] rounded-2xl p-6 md:p-8 shadow-2xl shadow-[#8b4dff]/10 max-h-[92vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-[#a8abc0] hover:text-[#f8f7ff] p-1 rounded-lg hover:bg-[#121526] transition-colors"
          aria-label="Close"
        >
          <Icon icon="lucide:x" className="w-5 h-5" />
        </button>

        {isSuccess ? (
          <div className="text-center py-8">
            <div className="w-16 h-16 bg-[#8b4dff]/10 text-[#8b4dff] rounded-full flex items-center justify-center mx-auto mb-4">
              <Icon icon="lucide:check" className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-heading font-bold mb-2 text-[#f8f7ff]">
              Message sent
            </h3>
            <p className="text-[#a8abc0] text-sm">
              Thanks for reaching out — we'll be back to you within one business day.
            </p>
          </div>
        ) : (
          <div>
            <h3 className="text-2xl font-heading font-bold mb-2 text-[#f8f7ff]">
              Start a conversation
            </h3>
            <p className="text-[#a8abc0] text-sm mb-6">
              Tell us about your project and growth goals. Let's build something great together.
            </p>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#a8abc0] mb-1">
                  Full name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ada Lovelace"
                  className="w-full min-h-11 bg-[#05070f] border border-[#242842] rounded-lg px-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#8b4dff]/50 focus:border-[#8b4dff] text-[#f8f7ff]"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#a8abc0] mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full min-h-11 bg-[#05070f] border border-[#242842] rounded-lg px-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#8b4dff]/50 focus:border-[#8b4dff] text-[#f8f7ff]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#a8abc0] mb-1">
                    Company
                  </label>
                  <input
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Buzz-worthy Co."
                    className="w-full min-h-11 bg-[#05070f] border border-[#242842] rounded-lg px-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#8b4dff]/50 focus:border-[#8b4dff] text-[#f8f7ff]"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#a8abc0] mb-1">
                  Tell us about your project
                </label>
                <textarea
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="We're launching a new…"
                  className="w-full bg-[#05070f] border border-[#242842] rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#8b4dff]/50 focus:border-[#8b4dff] resize-none text-[#f8f7ff]"
                />
              </div>
              <button
                type="submit"
                disabled={isLoading}
                className="w-full min-h-11 rounded-lg bg-[#8b4dff] text-white text-sm font-semibold hover:bg-[#8b4dff]/90 transition-all duration-300 hover:shadow-lg hover:shadow-[#8b4dff]/20 disabled:opacity-70 flex items-center justify-center gap-2"
              >
                {isLoading ? (
                  <Icon icon="lucide:loader-2" className="w-4 h-4 animate-spin" />
                ) : (
                  <>
                    Send message <Icon icon="lucide:arrow-up-right" className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

// --- Data ---
const UX_BASE = "https://uxmagic.blob.core.windows.net/public/project-documents/6a6c41e9dd85c2c53261d427/6a6c4436dd85c2c53262067e";

const IMG = {
  heroBg: `${UX_BASE}/1785481067681-6d242a28-imgdownloader-20af1f36.jpeg`,
  heroDash: `${UX_BASE}/1785481067996-d47b0f79-imgdownloader-5e430bac.jpeg`,
  approach: `${UX_BASE}/1785481069725-6effd71d-imgdownloader-3b4ad9a1.png`,
  howWeWork: `${UX_BASE}/1785481069587-2c802b20-imgdownloader-70de1792.png`,
  results: `${UX_BASE}/1785481067743-73a77f7e-imgdownloader-31f6559a.jpeg`,
  results1: `${UX_BASE}/1785481068526-1d12b51c-imgdownloader-13e028d6.png`,
  results2: `${UX_BASE}/1785481067700-0cab2b67-imgdownloader-ca208c0b.png`,
  cta: `${UX_BASE}/1785481069720-7ad57bb4-imgdownloader-2e588f80.png`,
};

const servicesData = [
  {
    image: `${UX_BASE}/1785481067682-5daffd1a-imgdownloader-39970f22.png`,
    title: "Social Media",
    description: "Community-first content with purpose beyond the scroll.",
  },
  {
    image: `${UX_BASE}/1785481067699-aa7ac14f-imgdownloader-d50aa212.png`,
    title: "Production",
    description: "Video and visual stories that stop people in their tracks.",
  },
  {
    image: `${UX_BASE}/1785481067702-b1138a75-imgdownloader-5b0fafae.png`,
    title: "Design",
    description: "Distinctive identities made for modern brands.",
  },
  {
    image: `${UX_BASE}/1785481067714-0e7dd32d-imgdownloader-4f578f2c.png`,
    title: "Landing Pages",
    description: "High-converting homes for valuable traffic.",
  },
  {
    image: `${UX_BASE}/1785481067724-69e2a6e4-imgdownloader-cd700900.png`,
    title: "Content Marketing",
    description: "Search-led content that compounds demand.",
  },
  {
    image: `${UX_BASE}/1785481069565-d1b4bf2b-imgdownloader-370335f2.png`,
    title: "Performance Ads",
    description: "Campaigns built to make every rupee work harder.",
  },
];

const faqData = [
  {
    question: "What does working with Buzz Club look like?",
    answer:
      "A focused partnership with clear goals, shared priorities and a team that keeps you close to the work. We integrate seamlessly with your internal team to drive real, measurable growth.",
  },
  {
    question: "How quickly can we get started?",
    answer:
      "We typically kick off within 2-3 weeks of signing the proposal, starting with our deep-dive discovery phase to align on strategy and deliverables.",
  },
  {
    question: "How do you measure success?",
    answer:
      "We align on KPIs like ROI, customer acquisition cost (CAC), and revenue growth — tracked in real-time dashboards you can access any time.",
  },
];

// --- Main page ---
export default function Home() {
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const [activeFaqIndex, setActiveFaqIndex] = useState(null);
  const [emailInput, setEmailInput] = useState("");
  const [newsletterStatus, setNewsletterStatus] = useState("idle");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleContactClick = () => setIsContactModalOpen(true);
  const handleFaqToggle = (i) => setActiveFaqIndex(activeFaqIndex === i ? null : i);
  const handleScrollToSection = (e, id) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    setNewsletterStatus("loading");
    setTimeout(() => {
      setNewsletterStatus("success");
      setEmailInput("");
      setTimeout(() => setNewsletterStatus("idle"), 3000);
    }, 1000);
  };

  return (
    <div className="min-h-screen w-full bg-[#05070f] flex flex-col relative overflow-hidden text-[#f8f7ff]" style={{ fontFamily: "'Inter', sans-serif" }}>
      <style
        dangerouslySetInnerHTML={{
          __html: `
            .font-heading { font-family: 'Space Grotesk', 'Inter', sans-serif; letter-spacing: -0.02em; }
            @keyframes bcfade { from { opacity: 0; transform: scale(0.96); } to { opacity: 1; transform: scale(1); } }
            .animate-bcfade { animation: bcfade 0.2s ease-out forwards; }
          `,
        }}
      />

      {/* Header */}
      <header className="px-5 py-4 sm:py-5 border-b border-[#242842] sticky top-0 bg-[#05070f]/85 backdrop-blur-md z-40">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <a
            href="#top"
            onClick={(e) => handleScrollToSection(e, "top")}
            className="flex items-center gap-3 group"
          >
            <span className="w-10 h-10 rounded-xl bg-black flex items-center justify-center overflow-hidden transition-transform duration-300 group-hover:scale-105">
              <img src={LOGO_URL} alt="Buzz Club" className="w-full h-full object-contain" />
            </span>
            <span className="font-heading font-bold text-base sm:text-lg tracking-tight">
              Buzz Club
            </span>
          </a>

          <nav className="hidden lg:flex gap-7 text-xs text-[#a8abc0] font-medium">
            <a href="#services" onClick={(e) => handleScrollToSection(e, "services")} className="hover:text-[#f8f7ff] transition-colors">Services</a>
            <a href="#approach" onClick={(e) => handleScrollToSection(e, "approach")} className="hover:text-[#f8f7ff] transition-colors">Approach</a>
            <a href="#results" onClick={(e) => handleScrollToSection(e, "results")} className="hover:text-[#f8f7ff] transition-colors">Results</a>
            <a href="#faq" onClick={(e) => handleScrollToSection(e, "faq")} className="hover:text-[#f8f7ff] transition-colors">FAQ</a>
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={handleContactClick}
              className="hidden sm:inline-flex min-h-11 px-4 sm:px-5 rounded-lg bg-[#8b4dff] text-white text-sm font-semibold hover:bg-[#8b4dff]/90 transition-all duration-300 hover:shadow-lg hover:shadow-[#8b4dff]/20 items-center"
            >
              Get in touch
            </button>
            <button
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="lg:hidden inline-flex items-center justify-center h-11 w-11 rounded-lg border border-[#242842] text-[#f8f7ff]"
              aria-label="Toggle menu"
            >
              <Icon icon={mobileMenuOpen ? "lucide:x" : "lucide:menu"} className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden mt-4 pt-4 border-t border-[#242842] animate-bcfade">
            <div className="max-w-6xl mx-auto flex flex-col gap-1">
              {[
                { id: "services", label: "Services" },
                { id: "approach", label: "Approach" },
                { id: "results", label: "Results" },
                { id: "faq", label: "FAQ" },
              ].map((l) => (
                <a
                  key={l.id}
                  href={`#${l.id}`}
                  onClick={(e) => handleScrollToSection(e, l.id)}
                  className="py-3 text-sm text-[#a8abc0] hover:text-[#f8f7ff] transition-colors"
                >
                  {l.label}
                </a>
              ))}
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  handleContactClick();
                }}
                className="mt-3 min-h-11 rounded-lg bg-[#8b4dff] text-white text-sm font-semibold w-full sm:hidden"
              >
                Get in touch
              </button>
            </div>
          </div>
        )}
      </header>

      <main id="top">
        {/* Hero */}
        <section className="relative px-5 pt-12 sm:pt-16 md:pt-24 overflow-hidden">
          <img
            src={IMG.heroBg}
            alt="Earth from space"
            className="absolute inset-0 w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#05070f]/40 via-[#05070f]/60 to-[#05070f]" />

          <div className="relative max-w-4xl mx-auto text-center z-10">
            <p className="text-[#8b4dff] text-[10px] sm:text-xs tracking-[0.24em] uppercase font-bold">
              Full-funnel marketing for ambitious brands
            </p>
            <h1 className="mt-5 text-[36px] sm:text-5xl md:text-6xl font-heading font-bold leading-[1.05] tracking-tight">
              Growth Digital<br />
              <span className="text-[#8b4dff]">Marketing Agency</span>
            </h1>
            <p className="max-w-xl mx-auto mt-5 text-[#a8abc0] text-sm md:text-base leading-6 px-2">
              We build the systems, stories and campaigns that turn attention into measurable growth.
            </p>
            <button
              onClick={handleContactClick}
              className="mt-8 min-h-11 px-6 rounded-lg bg-[#8b4dff] text-white text-sm font-semibold inline-flex items-center gap-2 hover:bg-[#8b4dff]/90 transition-all duration-300 hover:shadow-lg hover:shadow-[#8b4dff]/20"
            >
              Get in touch
              <Icon icon="lucide:arrow-up-right" className="w-4 h-4" />
            </button>
          </div>

          <div className="relative max-w-6xl mx-auto mt-12 sm:mt-16 rounded-t-xl overflow-hidden border border-[#242842] shadow-2xl shadow-[#8b4dff]/5">
            <img
              src={IMG.heroDash}
              alt="Buzz Club growth dashboard"
              className="w-full h-56 sm:h-72 md:h-[480px] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#05070f] via-transparent to-transparent" />
          </div>
        </section>

        {/* Services */}
        <section id="services" className="px-5 py-16 sm:py-20 md:py-28">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
              <div>
                <p className="text-[#8b4dff] text-[10px] tracking-[0.2em] uppercase font-bold">
                  What we do
                </p>
                <h2 className="mt-3 text-2xl sm:text-3xl md:text-4xl font-heading font-bold tracking-tight leading-tight">
                  Build the growth<br className="hidden sm:block" /> you can measure.
                </h2>
              </div>
              <p className="max-w-sm text-sm text-[#a8abc0] leading-6">
                A joined-up team of strategists, creatives and performance thinkers working towards your bottom line.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
              {servicesData.map((s, i) => (
                <ServiceCard key={i} {...s} />
              ))}
            </div>
          </div>
        </section>

        {/* Approach */}
        <section
          id="approach"
          className="px-5 py-16 sm:py-20 md:py-28 bg-[#121526] border-y border-[#242842]"
        >
          <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-10 md:gap-12 items-center">
            <div>
              <p className="text-[#8b4dff] text-[10px] tracking-[0.2em] uppercase font-bold">
                Your growth engine
              </p>
              <h2 className="mt-3 text-2xl sm:text-3xl md:text-4xl font-heading font-bold tracking-tight text-[#f8f7ff] leading-tight">
                The infrastructure for sustainable scale.
              </h2>
              <p className="mt-5 text-sm leading-6 text-[#a8abc0]">
                Performance is the connective tissue between every piece of work we make. We don't just launch campaigns; we build scalable growth loops.
              </p>
              <div className="mt-7 space-y-3 text-sm">
                {[
                  "One joined-up strategic team",
                  "Creative that earns attention",
                  "Transparent reporting, always",
                ].map((line) => (
                  <div key={line} className="flex items-center text-[#f8f7ff]">
                    <span className="w-5 h-5 rounded-full bg-[#8b4dff]/10 text-[#8b4dff] flex items-center justify-center mr-3 shrink-0">
                      <Icon icon="lucide:check" className="w-3.5 h-3.5" />
                    </span>
                    {line}
                  </div>
                ))}
              </div>
              <button
                onClick={handleContactClick}
                className="mt-8 min-h-11 px-6 rounded-lg bg-[#8b4dff] text-white font-semibold text-sm hover:bg-[#8b4dff]/90 transition-all duration-300 hover:shadow-lg hover:shadow-[#8b4dff]/20"
              >
                Explore our approach
              </button>
            </div>
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-[#8b4dff] to-[#e9e1ff] rounded-2xl blur opacity-20 group-hover:opacity-30 transition duration-1000" />
              <img
                src={IMG.approach}
                alt="Performance reporting overview"
                className="relative w-full max-h-[520px] object-cover rounded-xl bg-[#05070f] border border-[#242842]"
              />
            </div>
          </div>
        </section>

        {/* How we work */}
        <section className="px-5 py-16 sm:py-20 md:py-28 bg-[#e9e1ff] text-[#24104d]">
          <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-10 md:gap-12 items-center">
            <div>
              <p className="text-[#8b4dff] text-[10px] tracking-[0.2em] uppercase font-bold">
                How we work
              </p>
              <h2 className="mt-3 text-2xl sm:text-3xl md:text-4xl font-heading font-bold tracking-tight leading-tight">
                From first spark<br /> to real momentum.
              </h2>
              <p className="mt-5 text-sm leading-6 opacity-90">
                Clear thinking. Shared momentum. No black boxes. We guide you through a proven process designed to deliver predictable results.
              </p>
              <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4">
                {[
                  { n: "01", t: "Discover", d: "Deep dive into your brand, audience and market opportunities." },
                  { n: "02", t: "Strategise", d: "Formulate a tailored roadmap focused on high-impact channels." },
                  { n: "03", t: "Launch", d: "Execute campaigns with precision, high-quality creative and tracking." },
                  { n: "04", t: "Optimise", d: "Continuous testing and refinement to maximise your return on spend." },
                ].map((step) => (
                  <div
                    key={step.n}
                    className="bg-[#05070f] text-[#f8f7ff] rounded-xl p-4 sm:p-5 border border-black/10 shadow-sm"
                  >
                    <b className="text-[#8b4dff] text-lg">{step.n}</b>
                    <p className="mt-2 text-sm font-semibold">{step.t}</p>
                    <p className="text-xs text-[#a8abc0] mt-1">{step.d}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <img
                src={IMG.howWeWork}
                alt="Strategic growth roadmap"
                className="w-full max-h-[540px] object-cover rounded-xl shadow-xl"
              />
            </div>
          </div>
        </section>

        {/* Results */}
        <section id="results" className="px-5 py-16 sm:py-20 md:py-28">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-10 md:gap-12 items-center">
              <div>
                <p className="text-[#8b4dff] text-[10px] tracking-[0.2em] uppercase font-bold">
                  Industries we work with
                </p>
                <h2 className="mt-3 text-2xl sm:text-3xl md:text-4xl font-heading font-bold tracking-tight leading-tight">
                  Built for brands that won't stand still.
                </h2>
                <div className="mt-7 grid grid-cols-2 gap-3 text-sm">
                  {[
                    { icon: "lucide:shopping-bag", label: "E-commerce" },
                    { icon: "lucide:cpu", label: "Technology" },
                    { icon: "lucide:building-2", label: "Property & places" },
                    { icon: "lucide:utensils", label: "Hospitality" },
                  ].map((ind) => (
                    <span
                      key={ind.label}
                      className="p-3 rounded-lg bg-[#121526] border border-[#242842]/70 flex items-center gap-2 text-[#f8f7ff]"
                    >
                      <Icon icon={ind.icon} className="text-[#8b4dff] w-4 h-4" />
                      {ind.label}
                    </span>
                  ))}
                </div>
                <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4">
                  <div className="p-5 bg-[#0b0e19] border border-[#242842] rounded-xl">
                    <p className="text-2xl sm:text-3xl font-heading font-bold text-[#8b4dff]">
                      ₹15Cr+
                    </p>
                    <p className="mt-2 text-xs text-[#a8abc0]">Revenue tracked</p>
                  </div>
                  <div className="p-5 bg-[#0b0e19] border border-[#242842] rounded-xl">
                    <p className="text-2xl sm:text-3xl font-heading font-bold text-[#8b4dff]">
                      4.8x
                    </p>
                    <p className="mt-2 text-xs text-[#a8abc0]">Average paid return</p>
                  </div>
                </div>
              </div>
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-[#8b4dff] to-[#e9e1ff] rounded-2xl blur opacity-10 group-hover:opacity-20 transition duration-1000" />
                <img
                  src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1400&q=80"
                  alt="Connected industry growth"
                  className="relative w-full rounded-xl border border-[#242842] object-cover"
                />
              </div>
            </div>

            <div className="mt-10 sm:mt-12 grid sm:grid-cols-2 gap-5 sm:gap-6">
              <div className="overflow-hidden rounded-xl border border-[#242842] group">
                <img
                  src="https://images.unsplash.com/photo-1526324502790-ad8c7c6076df?w=1200&q=80"
                  alt="Global campaign reach"
                  className="w-full rounded-xl object-cover h-64 transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="overflow-hidden rounded-xl border border-[#242842] group">
                <img
                  src="https://images.unsplash.com/photo-1553877522-43269d4ea984?w=1200&q=80"
                  alt="Digital performance experience"
                  className="w-full rounded-xl object-cover h-64 transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="px-5 py-16 sm:py-20 md:py-28 bg-[#121526]">
          <div className="max-w-3xl mx-auto">
            <p className="text-center text-[#8b4dff] text-[10px] tracking-[0.2em] uppercase font-bold">
              Good to know
            </p>
            <h2 className="mt-3 text-center text-2xl sm:text-3xl font-heading font-bold tracking-tight">
              Frequently asked questions.
            </h2>
            <div className="mt-10 space-y-3">
              {faqData.map((f, i) => {
                const isOpen = activeFaqIndex === i;
                return (
                  <div
                    key={i}
                    className="bg-[#05070f] rounded-lg border border-[#242842] overflow-hidden transition-all duration-300"
                  >
                    <button
                      onClick={() => handleFaqToggle(i)}
                      className="w-full p-4 sm:p-5 text-left font-semibold text-sm flex items-center justify-between hover:text-[#8b4dff] transition-colors focus:outline-none gap-4"
                    >
                      <span>{f.question}</span>
                      <Icon
                        icon="lucide:chevron-down"
                        className={`w-4 h-4 text-[#a8abc0] transition-transform duration-300 shrink-0 ${
                          isOpen ? "rotate-180 text-[#8b4dff]" : ""
                        }`}
                      />
                    </button>
                    <div
                      className={`transition-all duration-300 ease-in-out overflow-hidden ${
                        isOpen ? "max-h-48 border-t border-[#242842]/60" : "max-h-0"
                      }`}
                    >
                      <div className="p-4 sm:p-5 text-sm text-[#a8abc0] leading-6">
                        {f.answer}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="px-5 py-20 sm:py-24 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#8b4dff]/5 to-transparent pointer-events-none" />
          <div className="relative z-10 max-w-2xl mx-auto">
            <div className="w-24 h-24 sm:w-28 sm:h-28 mx-auto mb-6 rounded-2xl bg-black flex items-center justify-center overflow-hidden">
              <img src={LOGO_URL} alt="Buzz Club" className="w-full h-full object-contain" />
            </div>
            <p className="text-[#8b4dff] text-[10px] tracking-[0.2em] uppercase font-bold">
              Let's make it happen
            </p>
            <h2 className="mt-4 text-3xl sm:text-4xl font-heading font-bold tracking-tight leading-tight">
              Ready to grow<br /> with more intent?
            </h2>
            <p className="mt-5 text-sm text-[#a8abc0] max-w-md mx-auto">
              Tell us where you want to go. We'll bring the momentum and strategic expertise to get you there.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row justify-center gap-3">
              <button
                onClick={handleContactClick}
                className="min-h-11 px-6 bg-[#8b4dff] text-white rounded-lg font-semibold text-sm hover:bg-[#8b4dff]/90 transition-all duration-300 hover:shadow-lg hover:shadow-[#8b4dff]/20"
              >
                Start a conversation
              </button>
              <a
                href="#services"
                onClick={(e) => handleScrollToSection(e, "services")}
                className="min-h-11 px-6 bg-[#121526] text-[#f8f7ff] rounded-lg font-semibold text-sm border border-[#242842] flex items-center justify-center hover:bg-[#121526]/80 transition-colors"
              >
                See our work
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="px-5 py-12 border-t border-[#242842] bg-[#0b0e19]">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8 text-xs">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-8 h-8 rounded-lg bg-black flex items-center justify-center overflow-hidden">
                <img src={LOGO_URL} alt="Buzz Club" className="w-full h-full object-contain" />
              </span>
              <b className="font-heading text-sm tracking-tight text-[#f8f7ff]">
                Buzz Club
              </b>
            </div>
            <p className="mt-4 text-[#a8abc0] leading-5 max-w-xs">
              A full-funnel agency for businesses ready to build enduring growth and capture market share.
            </p>
          </div>

          <div>
            <b className="text-[#f8f7ff] uppercase tracking-wider text-[10px]">
              Explore
            </b>
            <div className="mt-4 flex flex-col gap-2 text-[#a8abc0]">
              <a href="#services" onClick={(e) => handleScrollToSection(e, "services")} className="hover:text-[#8b4dff] transition-colors">Services</a>
              <a href="#approach" onClick={(e) => handleScrollToSection(e, "approach")} className="hover:text-[#8b4dff] transition-colors">Approach</a>
              <a href="#results" onClick={(e) => handleScrollToSection(e, "results")} className="hover:text-[#8b4dff] transition-colors">Results</a>
              <a href="#faq" onClick={(e) => handleScrollToSection(e, "faq")} className="hover:text-[#8b4dff] transition-colors">FAQ</a>
            </div>
          </div>

          <div>
            <b className="text-[#f8f7ff] uppercase tracking-wider text-[10px]">
              Stay in the loop
            </b>
            <p className="mt-2 text-[#a8abc0] mb-3">
              Subscribe to our newsletter for growth insights.
            </p>
            <form onSubmit={handleNewsletterSubmit} className="flex relative">
              <input
                type="email"
                required
                placeholder="Your email"
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                disabled={newsletterStatus === "loading" || newsletterStatus === "success"}
                className="min-h-11 w-full bg-[#05070f] border border-[#242842] rounded-l-lg px-3 text-xs focus:outline-none focus:ring-1 focus:ring-[#8b4dff] focus:border-[#8b4dff] disabled:opacity-60 text-[#f8f7ff]"
              />
              <button
                type="submit"
                disabled={newsletterStatus === "loading" || newsletterStatus === "success"}
                className="min-h-11 px-4 bg-[#8b4dff] text-white rounded-r-lg hover:bg-[#8b4dff]/90 transition-colors flex items-center justify-center disabled:opacity-80"
              >
                {newsletterStatus === "loading" ? (
                  <Icon icon="lucide:loader-2" className="w-4 h-4 animate-spin" />
                ) : newsletterStatus === "success" ? (
                  <Icon icon="lucide:check" className="w-4 h-4" />
                ) : (
                  <Icon icon="lucide:arrow-right" className="w-4 h-4" />
                )}
              </button>
            </form>
            {newsletterStatus === "success" && (
              <p className="text-[#8b4dff] text-[10px] mt-2 animate-bcfade">
                Successfully subscribed!
              </p>
            )}
          </div>
        </div>

        <div className="max-w-6xl mx-auto mt-12 pt-6 border-t border-[#242842]/50 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] text-[#a8abc0]">
          <p>© {new Date().getFullYear()} Buzz Club. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-[#f8f7ff] transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-[#f8f7ff] transition-colors">Terms of Service</a>
          </div>
        </div>
      </footer>

      <ContactModal
        isOpen={isContactModalOpen}
        onClose={() => setIsContactModalOpen(false)}
      />
    </div>
  );
}
