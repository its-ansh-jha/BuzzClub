import React, { useRef } from "react";
import { Link } from "react-router-dom";
import { Icon } from "@iconify/react";
import { motion, useScroll, useTransform, useSpring, useMotionValue, useAnimationFrame } from "framer-motion";
import { CONTACT, LOGO_URL, SERVICES, STATS, TESTIMONIALS, VALUES, WORK } from "../mock/mock";

const ease = [0.22, 1, 0.36, 1];
const reveal = { hidden: { opacity: 0, y: 40, filter: "blur(12px)" }, show: { opacity: 1, y: 0, filter: "blur(0px)" } };

function MagneticLink({ children, to = "/contact", dark = false }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 18 });
  const springY = useSpring(y, { stiffness: 260, damping: 18 });
  const handleMove = (event) => {
    const box = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - (box.left + box.width / 2)) * 0.16);
    y.set((event.clientY - (box.top + box.height / 2)) * 0.16);
  };
  const reset = () => { x.set(0); y.set(0); };
  return <motion.div style={{ x: springX, y: springY }} onMouseMove={handleMove} onMouseLeave={reset}>
    <Link to={to} className={dark ? "studio-button studio-button--dark" : "studio-button"}>
      <span>{children}</span><span className="studio-button__circle"><Icon icon="lucide:arrow-up-right" /></span>
    </Link>
  </motion.div>;
}

function ScrollMarquee({ items, reverse = false }) {
  const track = useRef(null);
  const x = useMotionValue(0);
  const velocity = useMotionValue(0);
  useAnimationFrame((_, delta) => {
    const speed = reverse ? -0.055 : 0.055;
    const next = x.get() + speed * delta + velocity.get() * 0.012;
    x.set(next % 50);
    velocity.set(velocity.get() * 0.92);
  });
  return <div className="studio-marquee" aria-hidden="true"><motion.div ref={track} className="studio-marquee__track" style={{ x: useTransform(x, (value) => value + "%") }}>{[...items, ...items].map((item, index) => <span key={item + "-" + index}>{item}<b>✳</b></span>)}</motion.div></div>;
}

function RevealText({ children, className = "" }) {
  return <motion.div className={className} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-120px" }} variants={reveal} transition={{ duration: 0.9, ease }}>{children}</motion.div>;
}

function StudioNav() {
  return <div className="studio-hero__utility"><span>Independent creative studio</span><span className="studio-hero__scroll"><i /> Scroll to explore</span></div>;
}

function Hero() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const mediaY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const mediaScale = useTransform(scrollYProgress, [0, 1], [1, 1.14]);
  const titleY = useTransform(scrollYProgress, [0, 1], [0, -100]);
  return <section ref={heroRef} className="studio-hero">
    <motion.video style={{ y: mediaY, scale: mediaScale }} className="studio-hero__media" autoPlay muted playsInline preload="auto" disablePictureInPicture controlsList="nodownload nofullscreen noremoteplayback" onContextMenu={(event) => event.preventDefault()} aria-hidden="true"><source src="/videos/honeycomb-matrix.mp4" type="video/mp4" /></motion.video>
    <div className="studio-hero__wash" /><div className="studio-hero__grid" aria-hidden="true" /><StudioNav />
    <motion.div style={{ y: titleY }} className="studio-hero__copy">
      <motion.div initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, duration: 0.8, ease }} className="studio-kicker"><span>●</span> Buzz Club / Patna, India / 2026</motion.div>
      <motion.h1 initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.11 } } }} className="studio-display studio-hero__title">
        {["Make", "your", "brand"].map((word) => <motion.span key={word} variants={reveal} transition={{ duration: 0.8, ease }}>{word}</motion.span>)}
        <motion.span variants={reveal} transition={{ duration: 0.8, ease }} className="studio-display__accent">impossible to ignore.</motion.span>
      </motion.h1>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.05, duration: 0.8, ease }} className="studio-hero__footer"><p>We build the systems, stories and campaigns that turn attention into measurable growth.</p><MagneticLink>Start a conversation</MagneticLink></motion.div>
    </motion.div>
    <div className="studio-hero__counter">01 <span>/ 06</span></div>
  </section>;
}

function Intro() {
  return <section className="studio-intro"><RevealText className="studio-intro__statement">Buzz Club is a full-funnel creative team for ambitious brands that want to be <em>noticed, remembered and chosen.</em></RevealText><div className="studio-intro__meta"><span>01 / Who we are</span><p>From branding and content creation to social media and digital marketing, we bring strategy, creativity and execution together.</p></div><ScrollMarquee items={["Strategy", "Content", "Social", "Production", "Design", "Growth"]} /></section>;
}

function ServicesRail() {
  return <section className="studio-services"><div className="studio-section-head"><span>02 / What we do</span><h2 className="studio-display">One team.<br /><i>Many ways</i> to move.</h2><p>Every engagement is built around your next meaningful move, not a menu of disconnected deliverables.</p></div><div className="studio-services__list">{SERVICES.map((service) => <RevealText key={service.id} className="studio-service-row"><span className="studio-service-row__number">{service.id}</span><div><Link to={"/services/" + service.slug}><h3>{service.title}</h3><p>{service.tagline}</p></Link></div><span className="studio-service-row__arrow"><Icon icon="lucide:arrow-up-right" /></span></RevealText>)}</div></section>;
}

function WorkWall() {
  return <section className="studio-work"><div className="studio-section-head"><span>03 / Selected work</span><h2 className="studio-display">Work that <i>moves</i><br />people.</h2><p>Real partnerships with education, hospitality and heritage brands.</p></div><div className="studio-work__wall">{WORK.map((item, index) => <RevealText key={item.id} className={"studio-work-card studio-work-card--" + (index + 1)}><Link to={"/work/" + item.slug}><div className="studio-work-card__image"><img src={item.image} alt={item.client + " project"} loading="lazy" /><span>{item.category}</span><b><Icon icon="lucide:arrow-up-right" /></b></div><div className="studio-work-card__caption"><span>{item.client}</span><h3>{item.title}</h3></div></Link></RevealText>)}</div><div className="studio-work__more"><MagneticLink to="/work" dark>View all work</MagneticLink></div></section>;
}

function Impact() {
  return <section className="studio-impact"><div className="studio-section-head"><span>04 / The signal</span><h2 className="studio-display">Good work leaves<br /><i>a signal.</i></h2></div><div className="studio-impact__stats">{STATS.map((stat, index) => <RevealText key={stat.label} className="studio-impact__stat"><span>0{index + 1}</span><strong>{stat.number}{stat.suffix}</strong><p>{stat.label}</p></RevealText>)}</div><div className="studio-impact__quote"><span>“</span><p>{TESTIMONIALS[0]?.reviews[0]}</p><small>{TESTIMONIALS[0]?.company} / Client partner</small></div></section>;
}

function Values() {
  return <section className="studio-values"><div className="studio-section-head"><span>05 / How we think</span><h2 className="studio-display">Make it matter.</h2></div><div className="studio-values__grid">{VALUES.slice(0, 4).map((value, index) => <RevealText key={value.title} className="studio-value"><span>0{index + 1}</span><h3>{value.title}</h3><p>{value.text}</p></RevealText>)}</div></section>;
}

function Closing() {
  return <section className="studio-closing"><div className="studio-closing__orb" /><div className="studio-closing__content"><img src={LOGO_URL} alt="Buzz Club" /><span>06 / Next chapter</span><h2 className="studio-display">Let&apos;s make<br /><i>some noise.</i></h2><p>Tell us where you want to go. We&apos;ll bring the momentum and strategic expertise to get you there.</p><MagneticLink>Start a conversation</MagneticLink><small>{CONTACT.emailGeneral} · {CONTACT.phone}</small></div></section>;
}

export default function ModernHome() {
  return <main className="studio-home"><Hero /><Intro /><ServicesRail /><WorkWall /><Impact /><Values /><Closing /></main>;
}
