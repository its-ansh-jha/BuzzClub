import React from "react";
import { Link } from "react-router-dom";
import { Icon } from "@iconify/react";
import { motion, useReducedMotion } from "framer-motion";
import { CONTACT, SERVICES, STATS, TESTIMONIALS, VALUES, WORK } from "../mock/mock";

const HERO_VIDEO = "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260314_131748_f2ca2a28-fed7-44c8-b9a9-bd9acdd5ec31.mp4";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

function GlassButton({ children, to = "/contact", className = "" }) {
  return (
    <Link to={to} className={"cinematic-glass cinematic-button " + className}>
      <span>{children}</span>
      <span className="cinematic-button__icon" aria-hidden="true"><Icon icon="lucide:arrow-up-right" /></span>
    </Link>
  );
}

function Reveal({ children, className = "", delay = 0 }) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.18 }}
      variants={fadeUp}
      transition={{ duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function MotionMarquee() {
  const reduceMotion = useReducedMotion();
  const items = ["Buzz Club", "Strategy", "Story", "Growth", "Content", "Campaigns"];
  const content = [...items, ...items];
  return (
    <div className="cinematic-marquee" aria-label="Buzz Club capabilities">
      <motion.div
        className="cinematic-marquee__track"
        animate={reduceMotion ? undefined : { x: ["0%", "-50%"] }}
        transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
      >
        {content.map((item, index) => <span key={item + index}>{item}<b aria-hidden="true"><Icon icon="lucide:asterisk" /></b></span>)}
      </motion.div>
    </div>
  );
}

function Hero() {
  return (
    <section className="cinematic-hero" aria-labelledby="hero-title">
      <video
        className="cinematic-hero__video"
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        disablePictureInPicture
        controlsList="nodownload nofullscreen noremoteplayback"
        onContextMenu={(event) => event.preventDefault()}
        aria-hidden="true"
      >
        <source src={HERO_VIDEO} type="video/mp4" />
        <source src="/videos/honeycomb-matrix.mp4" type="video/mp4" />
      </video>
      <div className="noise-overlay" aria-hidden="true" />
      <div className="cinematic-hero__gradient" aria-hidden="true" />

      <div className="cinematic-hero__content">
        <h1 id="hero-title" className="cinematic-hero__title animate-fade-rise">
          Make your <em>brand</em> <span>impossible to ignore.</span>
        </h1>
        <p className="cinematic-hero__subtitle animate-fade-rise-delay">
          We build the systems, stories, and campaigns that turn attention into measurable growth.
        </p>
        <div className="animate-fade-rise-delay-2">
          <GlassButton>Start a conversation</GlassButton>
        </div>
      </div>
    </section>
  );
}

function Intro() {
  return (
    <section className="cinematic-section cinematic-intro">
      <div className="cinematic-section__label">01 / Who we are</div>
      <Reveal className="cinematic-intro__grid">
        <h2 className="cinematic-display">Attention is <em>earned.</em></h2>
        <div>
          <p className="cinematic-lead">Buzz Club is a full-funnel creative team for ambitious brands that want to be noticed, remembered, and chosen.</p>
          <p className="cinematic-muted">From branding and content creation to social media and digital marketing, we bring strategy, creativity, and execution together to build brands that stand out.</p>
        </div>
      </Reveal>
      <MotionMarquee />
    </section>
  );
}

function ServicesSection() {
  return (
    <section className="cinematic-section cinematic-services relative">
      <div className="bg-noise" aria-hidden="true" />
      <div className="cinematic-section__label">02 / What we do</div>
      <Reveal className="cinematic-section__heading">
        <h2 className="cinematic-display">One team.<br /><em>Many ways</em> to move.</h2>
        <p className="cinematic-muted">Every engagement is built around your next meaningful move, not a menu of disconnected deliverables.</p>
      </Reveal>
      <div className="cinematic-list">
        {SERVICES.map((service) => (
          <Reveal key={service.id} className="cinematic-list__row">
            <span className="cinematic-list__number">{service.id}</span>
            <Link to={"/services/" + service.slug} className="cinematic-list__link">
              <span>
                <strong>{service.title}</strong>
                <small>{service.tagline}</small>
              </span>
              <Icon icon="lucide:arrow-up-right" aria-hidden="true" />
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function WorkSection() {
  return (
    <section className="cinematic-section cinematic-work">
      <div className="cinematic-section__label">03 / Selected work</div>
      <Reveal className="cinematic-section__heading">
        <h2 className="cinematic-display">Make work<br /><em>people feel.</em></h2>
        <p className="cinematic-muted">Real partnerships with education, hospitality, heritage, and growth-minded brands.</p>
      </Reveal>
      <div className="cinematic-work__grid">
        {WORK.map((item, index) => (
          <Reveal key={item.id} className={"cinematic-work-card cinematic-work-card--" + (index + 1)} delay={index * 0.06}>
            <Link to={"/work/" + item.slug}>
              <div className="cinematic-work-card__media">
                <img src={item.image} alt={item.client + " project"} loading="lazy" />
                <span>{item.category}</span>
                <b aria-hidden="true"><Icon icon="lucide:arrow-up-right" /></b>
              </div>
              <div className="cinematic-work-card__caption">
                <strong>{item.client}</strong>
                <span>{item.title}</span>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
      <div className="cinematic-centered-link"><Link to="/work">View all work <Icon icon="lucide:arrow-up-right" /></Link></div>
    </section>
  );
}

function ProofSection() {
  const quote = TESTIMONIALS[0];
  return (
    <section className="cinematic-section cinematic-proof">
      <div className="cinematic-section__label">04 / The signal</div>
      <Reveal className="cinematic-proof__heading">
        <h2 className="cinematic-display">Good work leaves<br /><em>a signal.</em></h2>
      </Reveal>
      <div className="cinematic-stats">
        {STATS.map((stat, index) => (
          <Reveal className="cinematic-stat" key={stat.label} delay={index * 0.05}>
            <span>0{index + 1}</span>
            <strong>{stat.number}{stat.suffix}</strong>
            <small>{stat.label}</small>
          </Reveal>
        ))}
      </div>
      <Reveal className="cinematic-quote">
        <span className="cinematic-quote__mark">“</span>
        <blockquote>{quote && quote.reviews[0]}</blockquote>
        <cite>{quote && quote.company} · Client partner</cite>
      </Reveal>
    </section>
  );
}

function ValuesSection() {
  return (
    <section className="cinematic-section cinematic-values">
      <div className="cinematic-section__label">05 / What we stand for</div>
      <Reveal className="cinematic-section__heading">
        <h2 className="cinematic-display">Create with<br /><em>purpose.</em></h2>
        <p className="cinematic-muted">Creativity with a reason behind it, strategy that starts with the bigger picture, and a team that works beside you.</p>
      </Reveal>
      <div className="cinematic-values__grid">
        {VALUES.slice(0, 4).map((value, index) => (
          <Reveal key={value.title} className="cinematic-value" delay={index * 0.06}>
            <span>0{index + 1}</span>
            <h3>{value.title}</h3>
            <p>{value.text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Closing() {
  return (
    <section className="cinematic-closing">
      <Reveal className="cinematic-closing__inner">
        <img src="/brand/buzz-club-logo.jpg" alt="Buzz Club" />
        <span>06 / Next chapter</span>
        <h2 className="cinematic-display">Let&apos;s make<br /><em>it happen.</em></h2>
        <p>Tell us where you want to go. We&apos;ll bring the momentum and strategic expertise to get you there.</p>
        <GlassButton>Start a conversation</GlassButton>
        <small>{CONTACT.emailGeneral} · {CONTACT.phone}</small>
      </Reveal>
    </section>
  );
}

export default function ModernHome() {
  return (
    <main className="cinematic-home prisma-page">
      <Hero />
      <Intro />
      <ServicesSection />
      <WorkSection />
      <ProofSection />
      <ValuesSection />
      <Closing />
    </main>
  );
}
