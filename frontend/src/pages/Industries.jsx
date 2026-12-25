import React from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import PageShell from "../components/PageShell";
import { Rise, SectionLabel, StudioCTA } from "../components/StudioElements";
import { INDUSTRIES, getIndustry } from "../seo/industryData";
import { SERVICES, WORK } from "../mock/mock";
import { getInsight } from "../seo/insightData";
import NotFound from "./NotFound";

export function Industries(){
 return <PageShell><section className="section">
   <Rise><SectionLabel number="INDUSTRIES">Different worlds. Shared ambition.</SectionLabel>
    <h1 className="heading-xl mt-6 max-w-5xl">Marketing built around your business.</h1>
    <p className="mt-8 text-white/70 max-w-3xl text-lg leading-relaxed">Different sectors need different creative, customer journeys and measurement. Explore how Buzz Club's services can work together for education, restaurants and hospitality, with examples from our published portfolio.</p></Rise>
    <div className="grid md:grid-cols-3 gap-5 mt-12">{INDUSTRIES.map(i=><Rise key={i.slug}><div className="rounded-3xl border border-[#242842] bg-[#0b0e19] p-8 h-full card-glow"><h2 className="heading-md">{i.name}</h2><p className="text-white/70 mt-4 leading-relaxed">{i.description}</p><Link className="studio-text-link mt-5" to={"/industries/"+i.slug}>Explore {i.name.toLowerCase()} <ArrowUpRight size={16} aria-hidden="true"/></Link></div></Rise>)}</div>
    <p className="mt-10 text-white/70 max-w-3xl">Have another type of business? Our work is not limited to these examples. Browse <Link to="/services" className="studio-text-link">our services</Link> or <Link to="/contact" className="studio-text-link">discuss your project</Link>.</p>
  </section><StudioCTA/></PageShell>;
}
export function IndustryDetail(){
 const {slug}=useParams(),i=getIndustry(slug);
 if(!i)return <NotFound/>;
 return <PageShell><section className="section pb-10"><Rise>
   <Link to="/industries" className="studio-text-link"><ArrowLeft size={16} aria-hidden="true"/> All industries</Link>
   <div className="eyebrow mt-8">BUZZ CLUB / {i.name}</div>
   <h1 className="heading-xl mt-6 max-w-5xl">{i.heading}</h1>
   <p className="mt-8 max-w-3xl text-white/70 text-lg leading-relaxed">{i.intro}</p>
   <Link to="/contact" className="btn-primary mt-8 inline-flex">Discuss your marketing plan <ArrowUpRight size={16} aria-hidden="true"/></Link>
 </Rise></section>
 <section className="section pt-0"><div className="grid md:grid-cols-2 gap-5">{i.sections.map(s=><Rise key={s.heading}><div className="rounded-3xl border border-[#242842] bg-[#0b0e19] p-8 h-full"><h2 className="heading-md">{s.heading}</h2><p className="text-white/70 mt-5 leading-relaxed">{s.body}</p></div></Rise>)}</div></section>
 <section className="section pt-0"><Rise><h2 className="heading-lg">Services for your project</h2><ul className="grid md:grid-cols-2 gap-5 mt-8">{i.services.map(slug=>{const s=SERVICES.find(x=>x.slug===slug);return <li key={slug} className="border-b border-[#242842] pb-4"><Link className="studio-text-link" to={"/services/"+slug}>{s.title}<ArrowUpRight size={16} aria-hidden="true"/></Link><p className="text-white/70 mt-2">{s.tagline}</p></li>})}</ul></Rise></section>
 <section className="section pt-0"><Rise><h2 className="heading-lg">Relevant Buzz Club work</h2><div className="grid md:grid-cols-2 gap-5 mt-8">{i.work.map(slug=>{const p=WORK.find(x=>x.slug===slug);return <div className="border border-[#242842] rounded-3xl p-8" key={slug}><h3 className="heading-md">{p.client}</h3><p className="text-white/70 mt-3">{p.title}</p><Link className="studio-text-link mt-4" to={"/work/"+slug}>View {p.client} case study<ArrowUpRight size={16} aria-hidden="true"/></Link></div>})}</div></Rise></section>
 <section className="studio-container studio-service-faq"><h2 className="heading-lg">Questions before you plan</h2>{i.faqs.map(f=><details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}
  <div className="mt-8 max-w-3xl"><h3 className="heading-md">Practical planning resources</h3><ul className="space-y-3 mt-6">{i.guides.map(slug=>{let g=getInsight(slug);return <li key={slug}><Link className="studio-text-link" to={"/insights/"+slug}>{g.title}</Link><p className="text-white/70 mt-2">{g.short}</p></li>})}</ul></div>
 </section><StudioCTA/></PageShell>;
}
