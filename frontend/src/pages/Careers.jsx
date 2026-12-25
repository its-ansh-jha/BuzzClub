import React from "react";
import { Link } from "react-router-dom";
import { ArrowDown, ArrowUpRight, Camera, Globe2, Layers3, MoveUpRight, PenTool, Users, Zap } from "lucide-react";
import PageShell from "../components/PageShell";
import { Rise, SectionLabel } from "../components/StudioElements";
import { CONTACT, JOBS, PERKS } from "../mock/mock";

const perkIcons = { creative: PenTool, learning: MoveUpRight, team: Users, production: Camera, momentum: Zap, growth: Layers3 };

function Header() {
  return (
    <section className="studio-container careers-hero">
      <Rise>
        <SectionLabel number="CAREERS">Good people. Better together.</SectionLabel>
        <h1>YOUR CRAFT.<br /><span>OUR NEXT CHAPTER.</span></h1>
        <div className="careers-hero-bottom">
          <p>Bring your curiosity. Find your people. Make work that means something — with a team that cares about the details as much as you do.</p>
          <a href="#open-roles" className="studio-button">Explore {JOBS.length} open roles<span className="studio-button-icon"><ArrowDown size={18} aria-hidden="true" /></span></a>
        </div>
      </Rise>
      <Rise className="careers-principles" delay={0.1}>
        <span><Globe2 size={17} aria-hidden="true" /> Remote-first</span>
        <span><Users size={17} aria-hidden="true" /> One creative team</span>
        <span><PenTool size={17} aria-hidden="true" /> Real brands. Real work.</span>
      </Rise>
    </section>
  );
}

function Perks() {
  return (
    <section className="studio-container careers-culture">
      <Rise className="careers-culture-intro">
        <SectionLabel number="01">Life at BuzzClub</SectionLabel>
        <h2>The people<br />{" "}behind the <span>creative.</span></h2>
        <p>We believe great work comes from great people. We’re building a team of creators, strategists, storytellers, and problem-solvers who love turning ideas into something people remember.</p>
      </Rise>
      <div className="careers-perks">
        {PERKS.map((perk, index) => {
          const Icon = perkIcons[perk.icon] || PenTool;
          return (
            <Rise key={perk.title} delay={(index % 2) * 0.06}>
              <article className="careers-perk">
                <div className="careers-perk-top"><span className="careers-perk-icon"><Icon size={24} strokeWidth={1.4} aria-hidden="true" /></span><span>0{index + 1}</span></div>
                <h3>{perk.title}</h3>
                <p>{perk.text}</p>
              </article>
            </Rise>
          );
        })}
      </div>
    </section>
  );
}

function Roles() {
  return (
    <section className="careers-open" id="open-roles">
      <div className="studio-container">
        <Rise className="careers-roles-heading">
          <div><SectionLabel number="02">Open roles</SectionLabel><h2>{JOBS.length} open positions.<br /><span>One growing creative team.</span></h2></div>
          <p>We’re building a remote-first team of creators, storytellers, and creative minds. If you’re passionate about your craft and ready to work on real brands, we’d love to hear from you.</p>
        </Rise>
        <div className="careers-role-table">
          <div className="careers-role-labels" aria-hidden="true"><span>THE OPPORTUNITY</span><span>SALARY / MONTH</span><span>HOW YOU’LL WORK</span><span /></div>
          {JOBS.map((job, index) => (
            <Rise key={job.id} delay={(index % 3) * 0.035}>
              <Link to={"/contact?role=" + encodeURIComponent(job.title)} className="careers-role" aria-label={"Apply for " + job.title}>
                <div className="careers-role-title"><span>{String(index + 1).padStart(2, "0")}</span><h3>{job.title}</h3></div>
                <div className="careers-role-salary"><small>Salary</small>{job.salary}</div>
                <div className="careers-role-type"><small>Type</small>{job.type}</div>
                <span className="careers-role-arrow"><ArrowUpRight size={22} aria-hidden="true" /></span>
              </Link>
            </Rise>
          ))}
        </div>
        <p className="careers-location-note">* On-location requirements for shoots can be discussed during the application process.</p>
      </div>
    </section>
  );
}

function Invitation() {
  return (
    <section className="studio-container careers-invitation">
      <Rise>
        <div className="careers-invitation-mark" aria-hidden="true"><ArrowUpRight size={60} strokeWidth={1} /></div>
        <SectionLabel number="AN OPEN DOOR">There’s more than one way to belong</SectionLabel>
        <h2>Don’t see your role?<br /><span>Make your introduction.</span></h2>
        <p>Freelancers, collaborators, and creative minds are always welcome. Tell us what you love doing and share a link to your best work.</p>
        <a href={"mailto:" + CONTACT.emailPress} className="studio-button">{CONTACT.emailPress}<span className="studio-button-icon"><ArrowUpRight size={19} aria-hidden="true" /></span></a>
      </Rise>
    </section>
  );
}

export default function Careers() {
  return <PageShell className="careers-page"><Header /><Perks /><Roles /><Invitation /></PageShell>;
}
