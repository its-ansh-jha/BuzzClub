import React from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowUpRight, ArrowLeft } from "lucide-react";
import PageShell from "../components/PageShell";
import Reveal from "../components/Reveal";
import { SectionLabel, StudioCTA } from "../components/StudioElements";
import { INSIGHTS, getInsight } from "../seo/insightData";
import { SERVICES } from "../mock/mock";
import { industryForGuide } from "../seo/industryData";
import NotFound from "./NotFound";
import CampaignEconomics from "../components/CampaignEconomics";

export function Insights(){
 return <PageShell>
  <section className="section">
   <Reveal><SectionLabel number="INSIGHTS">Useful thinking for ambitious brands.</SectionLabel>
    <h1 className="heading-xl mt-6 max-w-4xl">GOOD QUESTIONS.<br/><span className="text-[#ffc83d]">BETTER DECISIONS.</span></h1>
    <p className="mt-8 text-white/70 max-w-2xl text-lg">Practical guides from Buzz Club on search visibility, campaigns, content and marketing decisions, written for businesses in Patna and beyond.</p>
   </Reveal>
   <div className="grid md:grid-cols-2 gap-5 mt-12">
    {INSIGHTS.map(i=><Reveal key={i.slug}><Link className="block rounded-3xl border border-[#242842] bg-[#0b0e19] p-8 h-full card-glow group" to={"/insights/"+i.slug}><span className="eyebrow">{i.reading}</span><h2 className="heading-md mt-6">{i.title}</h2><p className="text-white/70 mt-4 leading-relaxed">{i.short}</p><span className="studio-text-link mt-5">Read the guide <ArrowUpRight size={16} aria-hidden="true"/></span></Link></Reveal>)}
   </div>
  </section>
  <StudioCTA/>
 </PageShell>;
}
export function InsightDetail(){
 const {slug}=useParams(), guide=getInsight(slug);
 if(!guide)return <NotFound/>;
 const service=SERVICES.find(s=>s.slug===guide.service);
 return <PageShell>
   <article className="section">
    <Reveal>
     <Link to="/insights" className="studio-text-link"><ArrowLeft size={16}/> All insights</Link>
     <div className="eyebrow mt-8">Buzz Club insights / {guide.reading}</div>
     <h1 className="heading-xl mt-6 max-w-5xl">{guide.title}</h1>
     <p className="mt-8 max-w-3xl text-lg text-white/70 leading-relaxed">{guide.intro}</p>
     <p className="text-white/50 mt-4">Published <time dateTime={guide.published}>{new Date(guide.published + "T00:00:00Z").toLocaleDateString("en-IN",{day:"numeric",month:"long",year:"numeric",timeZone:"UTC"})}</time> · Buzz Club</p>
    </Reveal>
    {guide.download && <div className="mt-8"><a className="btn-ghost inline-flex" href={guide.download.file} download>{guide.download.label} <ArrowUpRight size={16} aria-hidden="true"/></a></div>}
    {slug==="digital-marketing-budget-checklist" && <CampaignEconomics/>}
    {["meta-ads-lead-quality-checklist","seo-vs-google-ads","marketing-agency-proposal-scorecard"].includes(slug) && <p className="mt-8 max-w-3xl text-white/75">Estimate the cost and conversion assumptions in your plan with our <Link to="/insights/digital-marketing-budget-checklist#campaign-budget-calculator" className="studio-text-link">marketing budget and lead cost calculator</Link>.</p>}
    {slug === "marketing-agency-proposal-scorecard" && <section className="mt-10 max-w-4xl border border-[#242842] rounded-3xl bg-[#0b0e19] p-6 md:p-8"><h2 className="heading-md">Choosing the best digital marketing company in Patna: evaluate real work.</h2><p className="mt-4 text-white/75 leading-relaxed">This buyer guide is published by Buzz Club, not an independent ranking of agencies. Compare our documented creative work and services using the same criteria you would apply to another company.</p><ul className="mt-5 space-y-3"><li><Link className="studio-text-link" to="/work/chartered-commerce">Chartered Commerce: education video editing</Link></li><li><Link className="studio-text-link" to="/work/photon-classes">Photon Classes: video and social promotion</Link></li><li><Link className="studio-text-link" to="/work/swadhh-restaurant">Swadhh Restaurant: local campaigns and creative</Link></li><li><Link className="studio-text-link" to="/work/mithila-heritage">Mithila Heritage: branding and digital presence</Link></li></ul><p className="mt-6 text-white/75 leading-relaxed">Compare the scope of our <Link to="/services" className="studio-text-link">digital marketing services in Patna</Link>, <Link to="/services/seo-content-marketing" className="studio-text-link">SEO services</Link> and <Link to="/services/website-landing-pages" className="studio-text-link">website development</Link> before requesting a proposal.</p></section>}
    {slug === "seo-vs-google-ads" && <p className="mt-6 max-w-3xl text-white/75">Compare the practical work involved in <Link to="/services/seo-content-marketing" className="studio-text-link">SEO and content marketing</Link> before deciding how it should complement paid search.</p>}
    {slug === "digital-marketing-budget-checklist" && <p className="mt-6 max-w-3xl text-white/75">Build your estimate around the actual scope of <Link to="/services" className="studio-text-link">digital marketing services</Link>, including <Link to="/services/seo-content-marketing" className="studio-text-link">SEO and content marketing</Link> and <Link to="/services/website-landing-pages" className="studio-text-link">website and landing page development</Link> where needed.</p>}
    <div className="max-w-4xl mt-16">
    {guide.sections.map((section,index)=><Reveal key={section.heading} delay={0.04}><section className="border-t border-[#242842] py-10" id={"step-"+(index+1)}>
      <h2 className="heading-md">{section.heading}</h2>
      {section.paragraphs.map((paragraph,i)=><p key={i} className="mt-5 text-white/75 leading-relaxed text-lg">{paragraph}</p>)}
      {section.points?.length>0&&<ul className="list-disc pl-5 mt-5 space-y-2 text-white/75">{section.points.map(point=><li key={point}>{point}</li>)}</ul>}
    </section></Reveal>)}
    {guide.sources.length>0&&<section className="border-t border-[#242842] py-10"><h2 className="heading-md">Recommended reference material</h2><ul className="mt-5 space-y-3">{guide.sources.map(source=><li key={source.url}><a href={source.url} target="_blank" rel="noopener noreferrer" className="studio-text-link">{source.title}</a></li>)}</ul></section>}
    <section className="border-t border-[#242842] py-10"><h2 className="heading-md">Explore the related Buzz Club service</h2><p className="text-white/70 mt-4">If you want help planning this for your business, explore our <Link to={"/services/"+service.slug} className="studio-text-link">{service.title}</Link> service or <Link to="/contact" className="studio-text-link">contact us in Patna</Link>.</p>{industryForGuide(slug).length>0 && <ul className="mt-6 space-y-3">{industryForGuide(slug).map(i=><li key={i.slug}><Link to={"/industries/"+i.slug} className="studio-text-link">Explore {i.name.toLowerCase()}</Link></li>)}</ul>}<div className="mt-6"><Link to="/insights" className="studio-text-link">More practical guides <ArrowUpRight size={16}/></Link></div></section>
    </div>
   </article>
   <StudioCTA/>
  </PageShell>;
}
