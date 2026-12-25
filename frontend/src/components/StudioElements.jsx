import React from "react";
import ClientLogo from "./ClientLogo";
import AmbientVideo from "./AmbientVideo";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

export function Rise({ children, className = "", delay = 0 }) {
  const reduced = useReducedMotion() || typeof window === "undefined";
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
export function ArrowLink({ to, children, light = false, className = "" }) {
  return (
    <Link
      to={to}
      className={`studio-button ${light ? "studio-button--light" : ""} ${className}`}
    >
      <span>{children}</span>
      <span className="studio-button-icon">
        <ArrowUpRight size={19} aria-hidden="true" />
      </span>
    </Link>
  );
}
export function SectionLabel({ number, children }) {
  return (
    <div className="studio-label">
      <span className="studio-label-number">{number}</span>
      {children}
    </div>
  );
}
export function ProjectCard({ project, index = 0 }) {
  return (
    <Rise className="studio-project" delay={(index % 2) * 0.1}>
      <Link to={`/work/${project.slug}`} className="studio-project-link">
        <div
          className={`studio-project-art studio-project-art--${project.slug}`}
        >
          <div className="studio-project-top">
            <span className="studio-project-industry">{project.year}</span>
            <span>0{project.id} / BUZZ CLUB</span>
          </div>
          <div className="studio-project-lines" aria-hidden="true" />
          <span className="studio-project-word" aria-hidden="true">
            {
              [
                "Class apart.",
                "Brighter ideas.",
                "A taste of more.",
                "Rooted in stories.",
              ][project.id - 1]
            }
          </span>
          <div className="studio-logo-tile">
            <ClientLogo
              src={project.image}
              alt={`${project.client} logo`}
              loading="lazy"
              width="200"
              height="200"
            />
          </div>
          <span className="studio-project-view">
            <span>View collaboration</span><span className="studio-project-arrow"><ArrowUpRight size={20} aria-hidden="true" /></span>
          </span>
        </div>
        <div className="studio-project-caption">
          <h3>{project.client}</h3>
          <ArrowUpRight size={22} aria-hidden="true" />
        </div>
        <p className="studio-project-description">{project.title}</p>
        <div className="studio-project-tags">{project.category.split(" · ").map(tag => <span key={tag}>{tag}</span>)}</div>
      </Link>
    </Rise>
  );
}
export function StudioCTA() {
  return (
    <section className="studio-cta studio-cta--film">
      <AmbientVideo
        src="/videos/studio/gold-particles.mp4?v=20261002-131246"
        poster="/videos/studio/gold-particles-poster.jpg?v=20261002-131246"
        label="gold particles video"
        className="studio-cta-film"
      />
      <div className="studio-container">
        <Rise>
          <div className="studio-cta-top">
            <SectionLabel number="NEXT">
              Your next big thing starts here
            </SectionLabel>
            <span>GOOD PEOPLE. GREAT POSSIBILITIES.</span>
          </div>
          <Link to="/contact" className="studio-cta-title">
            LET’S MAKE
            <br />
            <span>SOME BUZZ.</span>
            <ArrowUpRight aria-hidden="true" />
          </Link>
          <div className="studio-cta-bottom">
            <p>
              Got a challenge? An idea? A wildly ambitious plan?
              <br />
              We’d love to hear it.
            </p>
            <ArrowLink to="/contact" light>
              Start a conversation
            </ArrowLink>
          </div>
        </Rise>
      </div>
    </section>
  );
}
