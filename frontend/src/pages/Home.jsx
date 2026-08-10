import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Icon } from "@iconify/react";
import { motion } from "framer-motion";
import { LOGO_URL, TESTIMONIALS } from "../mock/mock";

const FORMSPREE_ENDPOINT = "https://formspree.io/f/xkjwnepd";
let hasPlayedHomeHeroEntrance = false;

// --- Sub-components ---

const ServiceCard = ({ image, title, description }) => (
  <article className="bg-[#0b0e19] border border-[#242842] rounded-xl overflow-hidden transition-all duration-300 hover:border-[#ffc83d]/50 hover:shadow-lg hover:shadow-[#ffc83d]/5 group">
    <div className="overflow-hidden h-44 bg-white">
      <img
        src={image}
        alt={title}
        className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
      />
    </div>
    <div className="p-5 sm:p-6">
      <h3 className="font-heading font-semibold text-lg sm:text-xl text-[#f8f7ff] group-hover:text-[#ffc83d] transition-colors duration-300">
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
  const [error, setError] = useState("");

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");
    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json", "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, company, message, _subject: "New Buzz Club enquiry" }),
      });
      if (!response.ok) throw new Error("Form submission failed");
      setIsSuccess(true);
      setName("");
      setEmail("");
      setCompany("");
      setMessage("");
      setTimeout(() => {
        setIsSuccess(false);
        onClose();
      }, 2000);
    } catch {
      setError("We couldn't send that just now. Please try again or email us directly.");
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-[#05070f]/85 backdrop-blur-sm animate-bcfade">
      <div className="relative w-full max-w-lg bg-[#0b0e19] border border-[#242842] rounded-2xl p-6 md:p-8 shadow-2xl shadow-[#ffc83d]/10 max-h-[92vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-[#a8abc0] hover:text-[#f8f7ff] p-1 rounded-lg hover:bg-[#121526] transition-colors"
          aria-label="Close"
        >
          <Icon icon="lucide:x" className="w-5 h-5" />
        </button>

        {isSuccess ? (
          <div className="text-center py-8">
            <div className="w-16 h-16 bg-[#ffc83d]/10 text-[#ffc83d] rounded-full flex items-center justify-center mx-auto mb-4">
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
                  className="w-full min-h-11 bg-[#05070f] border border-[#242842] rounded-lg px-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#ffc83d]/50 focus:border-[#ffc83d] text-[#f8f7ff]"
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
                    placeholder="Your email address"
                    className="w-full min-h-11 bg-[#05070f] border border-[#242842] rounded-lg px-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#ffc83d]/50 focus:border-[#ffc83d] text-[#f8f7ff]"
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
                    className="w-full min-h-11 bg-[#05070f] border border-[#242842] rounded-lg px-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#ffc83d]/50 focus:border-[#ffc83d] text-[#f8f7ff]"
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
                  className="w-full bg-[#05070f] border border-[#242842] rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#ffc83d]/50 focus:border-[#ffc83d] resize-none text-[#f8f7ff]"
                />
              </div>
              <button
                type="submit"
                disabled={isLoading}
                className="w-full min-h-11 rounded-lg bg-[#ffc83d] text-white text-sm font-semibold hover:bg-[#ffc83d]/90 transition-all duration-300 hover:shadow-lg hover:shadow-[#ffc83d]/20 disabled:opacity-70 flex items-center justify-center gap-2"
              >
                {isLoading ? (
                  <Icon icon="lucide:loader-2" className="w-4 h-4 animate-spin" />
                ) : (
                  <>
                    Send message <Icon icon="lucide:arrow-up-right" className="w-4 h-4" />
                  </>
                )}
              </button>
              {error && <p className="text-red-300 text-xs text-center">{error}</p>}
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
  approach: `${UX_BASE}/1785481069725-6effd71d-imgdownloader-3b4ad9a1.png`,
  howWeWork: `${UX_BASE}/1785481069587-2c802b20-imgdownloader-70de1792.png`,
  results: `${UX_BASE}/1785481067743-73a77f7e-imgdownloader-31f6559a.jpeg`,
  results1: `${UX_BASE}/1785481068526-1d12b51c-imgdownloader-13e028d6.png`,
  results2: `${UX_BASE}/1785481067700-0cab2b67-imgdownloader-ca208c0b.png`,
  cta: `${UX_BASE}/1785481069720-7ad57bb4-imgdownloader-2e588f80.png`,
};

const servicesData = [
  {
    image: "/service-illustrations/bitmoji-social.png",
    title: "Social Media",
    description: "Community-first content with purpose beyond the scroll.",
  },
  {
    image: "/service-illustrations/bitmoji-production.png",
    title: "Production",
    description: "Video and visual stories that stop people in their tracks.",
  },
  {
    image: "/service-illustrations/bitmoji-design-brand.png",
    title: "Design",
    description: "Distinctive identities made for modern brands.",
  },
  {
    image: "/service-illustrations/bitmoji-design.png",
    title: "Landing Pages",
    description: "High-converting homes for valuable traffic.",
  },
  {
    image: "/service-illustrations/bitmoji-content.png",
    title: "Content Marketing",
    description: "Search-led content that compounds demand.",
  },
  {
    image: "/service-illustrations/bitmoji-ads.png",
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
  const [shouldAnimateHero] = useState(() => !hasPlayedHomeHeroEntrance);

  const handleContactClick = () => setIsContactModalOpen(true);
  const handleFaqToggle = (i) => setActiveFaqIndex(activeFaqIndex === i ? null : i);

  useEffect(() => {
    hasPlayedHomeHeroEntrance = true;
  }, []);

  return (
    <div className="min-h-screen w-full bg-[#05070f] flex flex-col relative overflow-hidden text-[#f8f7ff]" style={{ fontFamily: "'Inter', sans-serif" }}>
      <main id="top">
        {/* Hero */}
        <section className="hero-honeycomb relative overflow-hidden">
          <motion.video
            className="hero-honeycomb__media"
            autoPlay
            loop
            muted
            playsInline
            disablePictureInPicture
            controlsList="nodownload nofullscreen noremoteplayback"
            onContextMenu={(event) => event.preventDefault()}
            tabIndex={-1}
            aria-hidden="true"
            initial={shouldAnimateHero ? { opacity: 0.12 } : false}
            animate={{ opacity: 0.58 }}
            transition={{ duration: 1.2, delay: shouldAnimateHero ? 5 : 0, ease: "easeOut" }}
          >
            <source src="/videos/honeycomb-matrix.mp4" type="video/mp4" />
          </motion.video>
          <div className="hero-honeycomb__veil" aria-hidden="true" />

          <div className="hero-honeycomb__content relative px-5 max-w-4xl mx-auto text-center z-10">
            <motion.p
              initial={shouldAnimateHero ? { opacity: 0, y: -18 } : false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: shouldAnimateHero ? 1 : 0, ease: "easeOut" }}
              className="text-[#ffc83d] text-[10px] sm:text-xs tracking-[0.24em] uppercase font-bold"
            >
              Buzz Club · Full-funnel marketing for ambitious brands
            </motion.p>
            <h1 className="mt-5 text-[36px] sm:text-5xl md:text-6xl font-heading font-bold leading-[1.05] tracking-tight">
              <span className="block overflow-hidden pb-1">
                <motion.span
                  className="block"
                  initial={shouldAnimateHero ? { y: "115%" } : false}
                  animate={{ y: "0%" }}
                  transition={{ duration: 0.72, delay: shouldAnimateHero ? 2 : 0, ease: [0.22, 1, 0.36, 1] }}
                >
                  Make your brand
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-1">
                <motion.span
                  className="block text-[#FFE500]"
                  initial={shouldAnimateHero ? { y: "115%" } : false}
                  animate={{ y: "0%" }}
                  transition={{ duration: 0.72, delay: shouldAnimateHero ? 2.16 : 0, ease: [0.22, 1, 0.36, 1] }}
                >
                  impossible to ignore.
                </motion.span>
              </span>
            </h1>
            <motion.p
              initial={shouldAnimateHero ? { opacity: 0, y: 16 } : false}
              animate={{ opacity: 0.85, y: 0 }}
              transition={{ duration: 0.6, delay: shouldAnimateHero ? 3.5 : 0, ease: "easeOut" }}
              className="max-w-xl mx-auto mt-5 text-[#d7d9e5] text-sm md:text-base leading-6 px-2"
            >
              Strategy, content and campaigns designed to turn attention into lasting momentum.
            </motion.p>
            <motion.div
              initial={shouldAnimateHero ? { opacity: 0, scale: 0.9 } : false}
              animate={{ opacity: 1, scale: 1 }}
              transition={shouldAnimateHero ? { delay: 4.2, type: "spring", stiffness: 300, damping: 17, mass: 0.8 } : { duration: 0 }}
            >
              <Link
                to="/contact"
                className="mt-8 min-h-11 px-6 rounded-lg bg-[#FFE500] text-[#151100] text-sm font-semibold inline-flex items-center gap-2 hover:bg-[#fff04a] transition-colors duration-300 hover:shadow-lg hover:shadow-[#FFE500]/20"
              >
                Start a conversation
                <Icon icon="lucide:arrow-up-right" className="w-4 h-4" />
              </Link>
            </motion.div>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="px-5 py-16 sm:py-20 md:py-28">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
              <div>
                <p className="text-[#ffc83d] text-[10px] tracking-[0.2em] uppercase font-bold">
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
              <p className="text-[#ffc83d] text-[10px] tracking-[0.2em] uppercase font-bold">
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
                    <span className="w-5 h-5 rounded-full bg-[#ffc83d]/10 text-[#ffc83d] flex items-center justify-center mr-3 shrink-0">
                      <Icon icon="lucide:check" className="w-3.5 h-3.5" />
                    </span>
                    {line}
                  </div>
                ))}
              </div>
              <Link
                to="/contact"
                className="mt-8 min-h-11 px-6 rounded-lg bg-[#ffc83d] text-white font-semibold text-sm inline-flex items-center justify-center hover:bg-[#ffc83d]/90 transition-all duration-300 hover:shadow-lg hover:shadow-[#ffc83d]/20"
              >
                Explore our approach
              </Link>
            </div>
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-[#ffc83d] to-[#fff7e0] rounded-2xl blur opacity-20 group-hover:opacity-30 transition duration-1000" />
              <img
                src={IMG.approach}
                alt="Performance reporting overview"
                className="relative w-full max-h-[520px] object-cover rounded-xl bg-[#05070f] border border-[#242842]"
              />
            </div>
          </div>
        </section>

        {/* How we work */}
        <section className="px-5 py-16 sm:py-20 md:py-28 bg-[#fff7e0] text-[#2b1b05]">
          <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-10 md:gap-12 items-center">
            <div>
              <p className="text-[#ffc83d] text-[10px] tracking-[0.2em] uppercase font-bold">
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
                    <b className="text-[#ffc83d] text-lg">{step.n}</b>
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
                <p className="text-[#ffc83d] text-[10px] tracking-[0.2em] uppercase font-bold">
                  Teams we have supported
                </p>
                <h2 className="mt-3 text-2xl sm:text-3xl md:text-4xl font-heading font-bold tracking-tight leading-tight">
                  Work grounded in real partnerships.
                </h2>
                <div className="mt-7 grid grid-cols-2 gap-3 text-sm">
                  {[
                    { icon: "lucide:graduation-cap", label: "Chartered Commerce", slug: "chartered-commerce" },
                    { icon: "lucide:school", label: "Photon Classes", slug: "photon-classes" },
                    { icon: "lucide:utensils", label: "Swadhh Restaurant", slug: "swadhh-restaurant" },
                    { icon: "lucide:landmark", label: "Mithila Heritage", slug: "mithila-heritage" },
                  ].map((ind) => (
                    <Link
                      key={ind.label}
                      to={`/work/${ind.slug}`}
                      className="p-3 rounded-lg bg-[#121526] border border-[#242842]/70 flex items-center gap-2 text-[#f8f7ff] transition-colors duration-300 hover:border-[#ffc83d] hover:bg-[#ffc83d]/10 group"
                    >
                      <Icon icon={ind.icon} className="text-[#ffc83d] w-4 h-4 shrink-0" />
                      {ind.label}
                      <Icon
                        icon="lucide:arrow-up-right"
                        className="w-3.5 h-3.5 ml-auto text-[#a8abc0] opacity-0 group-hover:opacity-100 transition-opacity"
                      />
                    </Link>
                  ))}
                </div>
                <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4">
                  <div className="p-5 bg-[#0b0e19] border border-[#242842] rounded-xl">
                    <p className="text-2xl sm:text-3xl font-heading font-bold text-[#ffc83d]">
                      ₹15Cr+
                    </p>
                    <p className="mt-2 text-xs text-[#a8abc0]">Revenue tracked</p>
                  </div>
                  <div className="p-5 bg-[#0b0e19] border border-[#242842] rounded-xl">
                    <p className="text-2xl sm:text-3xl font-heading font-bold text-[#ffc83d]">
                      4.8x
                    </p>
                    <p className="mt-2 text-xs text-[#a8abc0]">Average paid return</p>
                  </div>
                </div>
              </div>
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-[#ffc83d] to-[#fff7e0] rounded-2xl blur opacity-10 group-hover:opacity-20 transition duration-1000" />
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
                  src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&q=80"
                  alt="Campaign strategy workshop"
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

        {/* Client testimonials */}
        <section id="testimonials" className="px-5 py-16 sm:py-20 md:py-28 bg-[#121526] border-y border-[#242842]">
          <div className="max-w-6xl mx-auto">
            <div className="max-w-2xl">
              <p className="text-[#ffc83d] text-[10px] tracking-[0.2em] uppercase font-bold">
                Client feedback
              </p>
              <h2 className="mt-3 text-2xl sm:text-3xl md:text-4xl font-heading font-bold tracking-tight leading-tight">
                Trusted by teams that care about growth.
              </h2>
            </div>
            <div className="mt-10 sm:mt-12 grid lg:grid-cols-2 gap-5 sm:gap-6">
              {TESTIMONIALS.map((testimonial) => (
                <article key={testimonial.id} className="rounded-2xl border border-[#242842] bg-[#0b0e19] p-5 sm:p-7">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-xl bg-white overflow-hidden shrink-0 p-1.5">
                      <img
                        src={testimonial.logo}
                        alt={`${testimonial.company} logo`}
                        className={`w-full h-full object-contain ${testimonial.company === "Mithila Heritage" ? "bg-white scale-[1.75] object-cover" : ""}`}
                      />
                    </div>
                    <div>
                      <h3 className="font-heading font-semibold text-lg text-[#f8f7ff]">{testimonial.company}</h3>
                      <p className="mt-0.5 text-xs text-[#a8abc0]">{testimonial.detail}</p>
                    </div>
                  </div>
                  <div className="mt-6 space-y-5">
                    {testimonial.reviews.map((review) => (
                      <blockquote key={review} className="border-l-2 border-[#ffc83d] pl-4">
                        <Icon icon="lucide:quote" className="w-4 h-4 text-[#ffc83d] mb-2" aria-hidden="true" />
                        <p className="text-sm leading-6 text-[#d7d8e5]">“{review}”</p>
                      </blockquote>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="px-5 py-16 sm:py-20 md:py-28 bg-[#121526]">
          <div className="max-w-3xl mx-auto">
            <p className="text-center text-[#ffc83d] text-[10px] tracking-[0.2em] uppercase font-bold">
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
                      className="w-full p-4 sm:p-5 text-left font-semibold text-sm flex items-center justify-between hover:text-[#ffc83d] transition-colors focus:outline-none gap-4"
                    >
                      <span>{f.question}</span>
                      <Icon
                        icon="lucide:chevron-down"
                        className={`w-4 h-4 text-[#a8abc0] transition-transform duration-300 shrink-0 ${
                          isOpen ? "rotate-180 text-[#ffc83d]" : ""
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
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#ffc83d]/5 to-transparent pointer-events-none" />
          <div className="relative z-10 max-w-2xl mx-auto">
            <div className="w-24 h-24 sm:w-28 sm:h-28 mx-auto mb-6 rounded-2xl bg-black flex items-center justify-center overflow-hidden">
              <img src={LOGO_URL} alt="Buzz Club" className="w-full h-full object-contain" />
            </div>
            <p className="text-[#ffc83d] text-[10px] tracking-[0.2em] uppercase font-bold">
              Let's make it happen
            </p>
            <h2 className="mt-4 text-3xl sm:text-4xl font-heading font-bold tracking-tight leading-tight">
              Ready to grow<br /> with more intent?
            </h2>
            <p className="mt-5 text-sm text-[#a8abc0] max-w-md mx-auto">
              Tell us where you want to go. We'll bring the momentum and strategic expertise to get you there.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row justify-center gap-3">
              <Link
                to="/contact"
                className="min-h-11 w-full sm:w-auto px-6 bg-[#ffc83d] text-white rounded-lg font-semibold text-sm inline-flex items-center justify-center hover:bg-[#ffc83d]/90 transition-all duration-300 hover:shadow-lg hover:shadow-[#ffc83d]/20"
              >
                Start a conversation
              </Link>
              <Link
                to="/work"
                className="min-h-11 px-6 bg-[#121526] text-[#f8f7ff] rounded-lg font-semibold text-sm border border-[#242842] flex items-center justify-center hover:bg-[#121526]/80 transition-colors"
              >
                See our work
              </Link>
            </div>
          </div>
        </section>
      </main>

      <ContactModal
        isOpen={isContactModalOpen}
        onClose={() => setIsContactModalOpen(false)}
      />
    </div>
  );
}
