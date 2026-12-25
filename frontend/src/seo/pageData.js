import { INSIGHTS } from "./insightData";
import { INDUSTRIES } from "./industryData";
import { AGENCY_QUESTIONS, getLocalServiceFAQs } from "./localQuestions";
import { FAQS, SERVICES, SERVICE_DETAILS, WORK } from "../mock/mock";

// Preserve the existing 308 apex → www redirect; all signals now identify the final URL.
export const SITE_URL = "https://www.buzzclub.in";
export const INDEX_ROBOTS = "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";
export const NOINDEX_ROBOTS = "noindex, follow";
export const HOME_META = {
  title: "Buzz Club | Digital Marketing Agency in Patna, Bihar",
  description: "Buzz Club is a digital marketing agency in Patna, Bihar. Explore SEO, social media, paid ads, branding, video and web design services.",
  label: "Home",
};
// Retain the existing home search title, recognizable brand wording, and every existing slug.
export const PAGE_META = {
  "/services": {title: "Digital Marketing Services in Patna | Buzz Club", description: "Explore Buzz Club's social media management, performance marketing, video production, branding, websites and SEO services in Patna and Bihar.", label:"Services"},
  "/work": {title: "Our Work & Marketing Case Studies | Buzz Club", description: "Explore selected Buzz Club work for education, hospitality and heritage brands, including videos, social campaigns, branding and digital creative.", label:"Work"},
  "/industries": {title:"Industry Marketing Services in Patna | Buzz Club",description:"Explore Buzz Club marketing for education, restaurants and hospitality, including content, search, branding, websites and campaigns.",label:"Industries"},
  "/insights": {title:"Marketing & SEO Insights | Buzz Club Patna",description:"Practical Buzz Club guides to SEO audits, digital marketing budgets, paid search and social media planning for businesses.",label:"Insights"},
  "/about": {title: "About Buzz Club | Growth Marketing Team in Patna", description: "Meet Buzz Club, a strategy, creative and growth marketing team based in Patna, Bihar. Discover our approach, team and work.", label:"About"},
  "/careers": {title: "Careers at Buzz Club | Join Our Marketing Team", description: "Explore careers at Buzz Club and help build brands, campaigns and digital growth systems that make an impact.", label:"Careers"},
  "/contact": {title: "Contact Buzz Club | Digital Marketing Agency in Patna", description: "Contact Buzz Club in Digha, Patna to discuss digital marketing, branding, social media, performance campaigns, SEO, video or websites.", label:"Contact"},
  "/privacy-policy": {title:"Privacy Policy | Buzz Club",description:"Buzz Club privacy policy.",label:"Privacy policy",noindex:true},
  "/terms": {title:"Terms of Use | Buzz Club",description:"Buzz Club terms of use.",label:"Terms",noindex:true},
};
const SERVICE_META = {
  "social-media-management": ["Social Media Marketing & Management in Patna | Buzz Club", "Social media strategy, content calendars, Reels, carousels, community management and monthly reporting for businesses in Patna and beyond."],
  "performance-marketing": ["Performance Marketing & Meta Ads in Patna | Buzz Club", "Paid campaigns across Meta, Google and YouTube, creative testing, landing page optimization and conversion reporting for growing brands."],
  "video-reel-production": ["Video & Reel Production in Patna | Buzz Club", "Plan and produce brand films, short-form Reels, motion graphics and campaign videos with Buzz Club's creative production team in Patna."],
  "branding-design": ["Branding & Graphic Design Agency in Patna | Buzz Club", "Brand positioning, visual identity, logo design, brand guidelines and creative assets for businesses with Buzz Club in Patna."],
  "website-landing-pages": ["Website Development Company in Patna | Buzz Club", "Website design and development in Patna for business sites, redesigns and landing pages. Explore responsive design, SEO-ready builds and project scope."],
  "seo-content-marketing": ["SEO Company in Patna | SEO Services | Buzz Club", "SEO services in Patna: technical audits, local SEO, keyword research, content marketing, internal linking and ethical authority building. Discuss your project."],
};
export function normalizePath(path) { return path === "/" ? "/" : path.replace(/\/+$/, "") || "/"; }
export const PUBLIC_PATHS = ["/", "/services", ...SERVICES.map(s=>"/services/"+s.slug), "/work", ...WORK.map(p=>"/work/"+p.slug), "/insights", ...INSIGHTS.map(i=>"/insights/"+i.slug), "/industries", ...INDUSTRIES.map(i=>"/industries/"+i.slug), "/about","/careers","/contact","/privacy-policy","/terms"];
export function getPageSEO(input) {
  const path = normalizePath(input);
  const service = SERVICES.find(s=>path==="/services/"+s.slug);
  const insight = INSIGHTS.find(i=>path==="/insights/"+i.slug);
  const industry = INDUSTRIES.find(i=>path==="/industries/"+i.slug);
  const project = WORK.find(p=>path==="/work/"+p.slug);
  let page = path === "/" ? HOME_META : PAGE_META[path];
  if (service) {
    const specific = SERVICE_META[service.slug];
    page = { title:specific?.[0] || service.title+" Services | Buzz Club",description:specific?.[1] || service.description,label:service.title };
  }
  if (industry) page={title:industry.title,description:industry.description,label:industry.name};
  if (project) page = {title:project.client+" | "+project.title+" | Buzz Club",description:project.client+": "+project.title+". A Buzz Club "+project.category.toLowerCase()+" case study.", label:project.client};
  if(insight) page = {title:insight.title+" | Buzz Club",description:insight.short,label:insight.title};
  const notFound = !page;
  page ||= {title:"Page not found | Buzz Club",description:"This Buzz Club page could not be found.",label:"Not found",noindex:true};
  const canonical = notFound ? null : SITE_URL + path;
  const graph = [];
  if (!notFound) {
    graph.push({"@type":"WebPage","@id":canonical+"#webpage",url:canonical,name:page.title,description:page.description,inLanguage:"en-IN",isPartOf:{"@id":SITE_URL+"/#website"},about:{"@id":SITE_URL+"/#organization"}});
    if (path !== "/" && !page.noindex) {
      const items = [{name:"Home",item:SITE_URL+"/"}];
      if (service) items.push({name:"Services",item:SITE_URL+"/services"});
      if (project) items.push({name:"Work",item:SITE_URL+"/work"});
      if (industry) items.push({name:"Industries",item:SITE_URL+"/industries"});
      if (insight) items.push({name:"Insights",item:SITE_URL+"/insights"});
      items.push({name:page.label,item:canonical});
      graph.push({"@type":"BreadcrumbList","@id":canonical+"#breadcrumbs",itemListElement:items.map((x,i)=>({"@type":"ListItem",position:i+1,...x}))});
    }
    if(service) graph.push({"@type":"Service","@id":canonical+"#service",name:service.title,serviceType:service.title,description:service.description,url:canonical,provider:{"@id":SITE_URL+"/#organization"},areaServed:["Patna","Bihar","India"]});
    if(industry) graph.push({"@type":"Service","@id":canonical+"#service",name:industry.heading,serviceType:industry.name,description:industry.description,url:canonical,provider:{"@id":SITE_URL+"/#organization"},areaServed:["Patna","Bihar","India"]});
    if(insight) graph.push({"@type":"Article","@id":canonical+"#article",headline:insight.title,description:insight.short,datePublished:insight.published,author:{"@id":SITE_URL+"/#organization"},publisher:{"@id":SITE_URL+"/#organization"},mainEntityOfPage:{"@id":canonical+"#webpage"},inLanguage:"en-IN"});
    const faqs=industry ? industry.faqs : path==="/" ? FAQS : path==="/services" ? [...FAQS,...AGENCY_QUESTIONS] : service ? [...(SERVICE_DETAILS[service.slug]?.faqs||[]),...getLocalServiceFAQs(service.slug)] : null;
    if(faqs?.length) graph.push({"@type":"FAQPage","@id":canonical+"#faq",mainEntity:faqs.map(f=>({"@type":"Question",name:f.q,acceptedAnswer:{"@type":"Answer",text:f.a}}))});
  }
  return {...page,path,canonical,notFound,robots:page.noindex?NOINDEX_ROBOTS:INDEX_ROBOTS,schema:{"@context":"https://schema.org","@graph":graph}};
}
