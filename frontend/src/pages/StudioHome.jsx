import React, { useRef, useState } from "react";
import ElasticContactLink from "../components/ElasticContactLink";
import AmbientVideo from "../components/AmbientVideo";
import ClientLogo from "../components/ClientLogo";
import CreativeSculpture from "../components/CreativeSculpture";
import { Link } from "react-router-dom";
import {
  ArrowDown,
  ArrowUpRight,
  Plus,
  Minus,
  Pause,
  Play,
  Asterisk,
} from "lucide-react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";
import {
  WORK,
  SERVICES,
  STATS,
  TESTIMONIALS,
  FAQS,
  PROCESS,
} from "../mock/mock";
import {
  Rise,
  ArrowLink,
  SectionLabel,
  ProjectCard,
  StudioCTA,
} from "../components/StudioElements";

function Hero() {
  const reduced = useReducedMotion() || typeof window === "undefined";
  const [paused, setPaused] = useState(false);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(y, { stiffness: 70, damping: 22 });
  const rotateY = useSpring(x, { stiffness: 70, damping: 22 });
  const art = useRef(null);
  const onMove = (event) => {
    if (reduced || paused || event.pointerType === "touch") return;
    const rect = art.current.getBoundingClientRect();
    x.set(((event.clientX - rect.left) / rect.width - 0.5) * 28);
    y.set(((event.clientY - rect.top) / rect.height - 0.5) * -28);
  };
  return (
    <section className="studio-hero studio-container">
      <div className="studio-hero-kicker">
        <span>
          <i /> INDEPENDENT MINDS. COLLECTIVE IMPACT.
        </span>
        <span>PATNA, INDIA ↗ WORKING EVERYWHERE</span>
      </div>
      <div className="studio-hero-main">
        <div className="studio-hero-copy">
          <h1>
            <span className="studio-line-mask">
              <motion.span
                initial={reduced ? false : { y: "110%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              >
                GOOD IDEAS.
              </motion.span>
            </span>
            <span className="studio-line-mask">
              <motion.span
                initial={reduced ? false : { y: "110%" }}
                animate={{ y: 0 }}
                transition={{
                  duration: 0.9,
                  delay: 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                LOUD <em>IMPACT.</em>
              </motion.span>
            </span>
          </h1>
          <Rise delay={0.25} className="studio-hero-description">
            <p>
              We turn brands into <strong>the ones people talk about.</strong>{" "}
              Strategy, design, content and campaigns. Buzz Club is a digital marketing agency in Patna, all in one creative club.
            </p>
            <div className="studio-hero-actions">
              <ElasticContactLink>Let’s collaborate</ElasticContactLink>
              <a href="#selected-work" className="studio-hero-secondary">Selected work <ArrowDown size={16} aria-hidden="true" /></a>
            </div>
            <div className="studio-hero-proof">
              <div className="studio-proof-logos">
                {WORK.map(project => (
                  <Link key={project.id} to={"/work/" + project.slug} aria-label={"View our work for " + project.client}>
                    <ClientLogo src={project.image} alt="" sizes="26px" width="44" height="44" />
                    <span className="sr-only">{project.client} project</span>
                  </Link>
                ))}
              </div>
              <p>Different brands.<br /><strong>One creative partner.</strong></p>
            </div>
          </Rise>
        </div>
        <div
          ref={art}
          className={`studio-hero-art ${paused ? "is-paused" : ""}`}
          onPointerMove={onMove}
          onPointerLeave={() => {
            x.set(0);
            y.set(0);
          }}
        >
          <div className="studio-art-grid" aria-hidden="true" />
          <motion.div
            className="studio-sculpture-tilt"
            style={{ rotateX, rotateY }}
            aria-hidden="true"
          >
            <CreativeSculpture />
          </motion.div>
          <span
            className="studio-art-cross studio-art-cross--top"
            aria-hidden="true"
          >
            +
          </span>
          <span
            className="studio-art-cross studio-art-cross--bottom"
            aria-hidden="true"
          >
            +
          </span>
          <div className="studio-art-caption">
            <span>CREATIVITY, IN CONSTANT MOTION.</span>
            <button
              type="button"
              onClick={() => setPaused(!paused)}
              aria-label={
                paused ? "Play artwork animation" : "Pause artwork animation"
              }
              aria-pressed={paused}
            >
              {paused ? <Play size={15} /> : <Pause size={15} />}
            </button>
          </div>
          <span className="studio-art-stamp">
            BUILT TO
            <br />
            <b>STAND OUT.</b>
            <ArrowUpRight size={25} aria-hidden="true" />
          </span>
        </div>
      </div>
      <div className="studio-hero-bottom">
        <a href="#selected-work">
          SCROLL TO EXPLORE <ArrowDown size={16} aria-hidden="true" />
        </a>
        <span>A FULL-FUNNEL CREATIVE & MARKETING AGENCY</span>
        <span>STRATEGY → CREATIVE → GROWTH</span>
      </div>
    </section>
  );
}
function Ticker() {
  const [paused, setPaused] = useState(false);
  return (
    <div
      className={paused ? "studio-ticker is-paused" : "studio-ticker"}
      aria-label="Strategy, content, design, digital, impact"
    >
      <div className="studio-ticker-track" aria-hidden="true">
        {[0, 1].map((copy) => (
          <div className="studio-ticker-group" key={copy}>
            {["STRATEGY", "CONTENT", "DESIGN", "DIGITAL", "IMPACT"].map(
              (word) => (
                <React.Fragment key={word}>
                  <span>{word}</span>
                  <Asterisk />
                </React.Fragment>
              ),
            )}
          </div>
        ))}
      </div>
      <button
        className="studio-ticker-control"
        type="button"
        onClick={() => setPaused(!paused)}
        aria-label={
          paused ? "Play moving service text" : "Pause moving service text"
        }
        aria-pressed={paused}
      >
        {paused ? <Play size={15} /> : <Pause size={15} />}
      </button>
    </div>
  );
}
function Intro() {
  return (
    <section className="studio-container studio-intro" id="about">
      <Rise>
        <SectionLabel number="01">The club, in a few words</SectionLabel>
      </Rise>
      <Rise>
        <h2>
          Attention is earned.
          <br />
          We make you <span>worth it.</span>
        </h2>
        <div className="studio-intro-detail">
          <p>
            We’re a 10-member team of creators, strategists and storytellers.
            From a single freelancer with a laptop to a creative partner for
            ambitious brands — we bring the thinking, the making and the
            momentum.
          </p>
          <Link to="/about" className="studio-text-link">
            Meet Buzz Club <ArrowUpRight size={18} />
          </Link>
        </div>
      </Rise>
      <div className="studio-stats">
        {STATS.map((stat, i) => (
          <Rise key={stat.label} delay={i * 0.06}>
            <span className="studio-stat-number">
              {stat.number}
              <span>{stat.suffix}</span>
            </span>
            <p>{stat.label}</p>
          </Rise>
        ))}
      </div>
    </section>
  );
}
function SelectedWork() {
  return (
    <section className="studio-work-section" id="selected-work">
      <div className="studio-container">
        <Rise className="studio-section-heading">
          <div>
            <SectionLabel number="02">A few of our collaborations</SectionLabel>
            <h2>
              REAL BRANDS.
              <br />
              <span>REAL BUZZ.</span>
            </h2>
          </div>
          <div className="studio-work-heading-aside">
            <p>Different worlds. Shared ambition.<br />A closer look at what we build together.</p>
            <ArrowLink to="/work" light>Explore our work</ArrowLink>
          </div>
        </Rise>
        <div className="studio-project-grid">
          {WORK.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
function Capabilities() {
  return (
    <section className="studio-container studio-capabilities" id="services">
      <Rise className="studio-capabilities-intro">
        <SectionLabel number="03">Good at a lot. Great together.</SectionLabel>
        <h2>
          YOUR NEXT
          <br />
          UNFAIR
          <br />
          <span>ADVANTAGE.</span>
        </h2>
        <p>
          A joined-up team. An entire creative toolkit. Every piece built around
          your business.
        </p>
        <ArrowLink to="/services">Our capabilities</ArrowLink>
      </Rise>
      <ul className="studio-service-list">
        {SERVICES.map((service, i) => (
          <Rise as="li" key={service.id} delay={i * 0.035}>
            <div className="studio-service-row">
              <span className="studio-service-number">{service.id}</span>
              <div>
                <div className="studio-service-title"><Link className="studio-service-name" to={`/services/${service.slug}`}>{service.title}</Link></div>
                <p>{service.tagline}</p>
              </div>
              <span className="studio-service-arrow"><ArrowUpRight aria-hidden="true" /></span>
            </div>
          </Rise>
        ))}
      </ul>
    </section>
  );
}
function Approach() {
  return (
    <section className="studio-approach" id="approach">
      <div className="studio-container">
        <Rise className="studio-section-heading">
          <div>
            <SectionLabel number="04">How we work</SectionLabel>
            <h2>
              LESS GUESSWORK.
              <br />
              <span>MORE GOING PLACES.</span>
            </h2>
          </div>
          <p>
            Good chemistry. Clear goals.
            <br />A process that keeps things moving.
          </p>
        </Rise>
        <figure className="studio-process-film">
          <AmbientVideo
            src="/videos/studio/creative-process.mp4?v=20261002-131036"
            poster="/videos/studio/creative-process-poster.jpg?v=20261002-131036"
            label="creative process video"
          />
          <figcaption>
            <div className="studio-film-label"><span aria-hidden="true" /> THE MAKING OF A GOOD IDEA</div>
            <h3>From the first sketch<br />{" "}to the <em>final cut.</em></h3>
            <p>Strategy on the table. Creativity in motion. Every detail, considered.</p>
            <Link to="/about" className="studio-text-link">Inside the club <ArrowUpRight size={18} aria-hidden="true" /></Link>
            <small>An AI-generated creative vignette.</small>
          </figcaption>
        </figure>
        <ol className="studio-process-grid">
          {PROCESS.map((step, i) => (
            <Rise as="li" key={step.step} delay={(i % 3) * 0.06}>
              <div className="studio-process-card">
                <span>
                  {step.step}
                  <ArrowUpRight size={19} aria-hidden="true" />
                </span>
                <div className="studio-process-title">{step.title}</div>
                <p>{step.text}</p>
              </div>
            </Rise>
          ))}
        </ol>
      </div>
    </section>
  );
}
function Voices() {
  const [active, setActive] = useState(0);
  const review = TESTIMONIALS[active];
  return (
    <section className="studio-container studio-voices" id="results">
      <Rise className="studio-voices-intro">
        <SectionLabel number="05">Straight from our partners</SectionLabel>
        <h2>GOOD WORK.<br /><span>GREAT COMPANY.</span></h2>
        <p>The best part of what we do?<br />The people we get to do it with.</p>
        <Link to="/work" className="studio-text-link">Meet our collaborators <ArrowUpRight size={18} aria-hidden="true" /></Link>
      </Rise>
      <Rise className="studio-review-card">
        <div className="studio-review-card-top">
          <span className="studio-quote-mark" aria-hidden="true">“</span>
          <span>THE CLIENT PERSPECTIVE / 0{active + 1}</span>
        </div>
        <div aria-live="polite" aria-atomic="true">
          <motion.blockquote key={active} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
            “{review.reviews[0]}”
          </motion.blockquote>
          <div className="studio-review-byline">
            <ClientLogo src={review.logo} alt="" sizes="(max-width: 760px) 36px, 46px" width="58" height="58" loading="lazy" />
            <div><strong>{review.company}</strong><span>{review.detail}</span></div>
          </div>
        </div>
        <div className="studio-review-controls" aria-label="Choose a client review">
          {TESTIMONIALS.map((item, i) => (
            <button key={item.id} type="button" className={active === i ? "is-active" : ""}
              onClick={() => setActive(i)} aria-label={"Read review from " + item.company} aria-pressed={active === i}>
              <span aria-hidden="true">0{i + 1}</span>{item.company}
            </button>
          ))}
        </div>
      </Rise>
    </section>
  );
}
function FAQ() {
  const [open, setOpen] = useState(0);
  return (
    <section className="studio-container studio-faq" id="faq">
      <Rise>
        <SectionLabel number="06">Before we say hello</SectionLabel>
        <h2>
          GOOD
          <br />
          <span>QUESTIONS.</span>
        </h2>
        <Link to="/contact" className="studio-text-link">
          Ask us something else <ArrowUpRight size={18} />
        </Link>
      </Rise>
      <div>
        {FAQS.map((faq, i) => (
          <div className={"studio-faq-item" + (open === i ? " is-open" : "")} key={faq.q}>
            <h3>
              <button
                onClick={() => setOpen(open === i ? -1 : i)}
                aria-expanded={open === i}
                aria-controls={`faq-answer-${i}`}
              >
                {faq.q}
                {open === i ? <Minus size={20} /> : <Plus size={20} />}
              </button>
            </h3>
            <div id={`faq-answer-${i}`} hidden={open !== i}>
              <p>{faq.a}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
export default function StudioHome() {
  return (
    <main id="main-content" className="studio-home">
      <Hero />
      <Ticker />
      <Intro />
      <SelectedWork />
      <Capabilities />
      <section className="studio-container" aria-label="Digital marketing in Patna">
        <div className="max-w-3xl pb-12">
          <h2 className="heading-md">A digital marketing agency in Patna for your next big idea.</h2>
          <p className="text-white/70 mt-4 leading-relaxed">
            From our studio in Digha, we work with businesses in Patna and beyond.
            We edited course announcements and student testimonials for{" "}
            <Link to="/work/chartered-commerce" className="studio-text-link">Chartered Commerce</Link>,
            paired Reels with local promotions for{" "}
            <Link to="/work/swadhh-restaurant" className="studio-text-link">Swadhh Restaurant</Link>{" "}
            and developed branding and content for{" "}
            <Link to="/work/mithila-heritage" className="studio-text-link">Mithila Heritage</Link>.
          </p>
          <p className="text-white/70 mt-4 leading-relaxed">
            Where do customers get stuck? If they struggle to find you in search, explore our{" "}
            <Link to="/services/seo-content-marketing" className="studio-text-link">SEO services</Link>.
            If they reach your site but can’t find a way to enquire, look at our{" "}
            <Link to="/services/website-landing-pages" className="studio-text-link">web design services</Link>.
            For a launch with a fixed date, see how we plan{" "}
            <Link to="/services/performance-marketing" className="studio-text-link">paid campaigns</Link>.
          </p>
          <p className="text-white/70 mt-4 leading-relaxed">
            How do you choose the best marketing agency in Patna for your business?
            Give each team the same brief. For a coaching institute opening a new batch,
            ask who will film the course preview, where enquiries will go and how the
            team will distinguish enquiries from admissions.{" "}
            <Link className="studio-text-link" to="/services#patna-marketing-guide">Questions to ask an agency <ArrowUpRight size={16} aria-hidden="true" /></Link>
          </p>
          <p className="text-white/70 mt-4 leading-relaxed">
            Use our <Link to="/insights/marketing-agency-proposal-scorecard" className="studio-text-link">agency proposal scorecard</Link>{" "}
            to compare deliverables, revisions and account ownership. Enter agency fees
            and ad spend separately in the{" "}
            <Link to="/insights/digital-marketing-budget-checklist#campaign-budget-calculator" className="studio-text-link">campaign budget calculator</Link>{" "}
            to estimate the cost per customer.
          </p>
          <Link className="studio-text-link mt-3 mr-6" to="/industries">Marketing by industry <ArrowUpRight size={16} aria-hidden="true" /></Link>
          <Link className="studio-text-link mt-3" to="/insights">Marketing and SEO guides <ArrowUpRight size={16} aria-hidden="true" /></Link>
        </div>
      </section>
      <Approach />
      <Voices />
      <FAQ />
      <StudioCTA />
    </main>
  );
}
