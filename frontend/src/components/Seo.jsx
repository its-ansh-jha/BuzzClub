import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { BLOG_POSTS, SERVICES, WORK } from "../mock/mock";

const SITE_URL = "https://buzzclub.in";
const DEFAULT = {
  title: "Buzz Club | Growth Digital Marketing Agency",
  description:
    "Buzz Club is a full-funnel growth marketing agency for ambitious brands. We combine brand strategy, social media, performance marketing, SEO, content, video and high-converting websites.",
  keywords:
    "Buzz Club, BuzzClub, BunClub, digital marketing agency, growth marketing agency, social media marketing, performance marketing, SEO agency, branding agency, video production, web design",
};

const PAGE_META = {
  "/services": {
    title: "Digital Marketing Services | Buzz Club",
    description: "Explore Buzz Club's social media, performance marketing, video production, branding, website and SEO services for growing brands.",
  },
  "/work": {
    title: "Our Work & Marketing Case Studies | Buzz Club",
    description: "See selected Buzz Club brand, web, social and growth marketing work built to create measurable business results.",
  },
  "/about": {
    title: "About Buzz Club | Growth Marketing Team",
    description: "Meet Buzz Club, the strategy, creative and growth marketing team helping ambitious brands earn attention and turn it into growth.",
  },
  "/blog": {
    title: "Marketing Insights & Growth Ideas | Buzz Club Journal",
    description: "Practical insights on brand strategy, social media, SEO, content, creative and digital growth from the Buzz Club team.",
  },
  "/careers": {
    title: "Careers at Buzz Club | Join Our Marketing Team",
    description: "Explore careers at Buzz Club and help build brands, campaigns and digital growth systems that make an impact.",
  },
  "/contact": {
    title: "Contact Buzz Club | Start Your Growth Project",
    description: "Contact Buzz Club to discuss digital marketing, branding, social media, performance campaigns, SEO, video or web design.",
  },
  "/privacy-policy": { title: "Privacy Policy | Buzz Club", description: "Buzz Club privacy policy.", noindex: true },
  "/terms": { title: "Terms of Use | Buzz Club", description: "Buzz Club terms of use.", noindex: true },
};

function getPageMeta(pathname) {
  const service = SERVICES.find((item) => pathname === `/services/${item.slug}`);
  if (service) return { title: `${service.title} Services | Buzz Club`, description: service.description };

  const project = WORK.find((item) => pathname === `/work/${item.slug}`);
  if (project) return { title: `${project.title} | Buzz Club Case Study`, description: `${project.client}: ${project.title}. A Buzz Club ${project.category.toLowerCase()} case study.` };

  const post = BLOG_POSTS.find((item) => pathname === `/blog/${item.slug}`);
  if (post) return { title: `${post.title} | Buzz Club Journal`, description: post.excerpt };

  return PAGE_META[pathname] || DEFAULT;
}

function setMeta(selector, attributes) {
  let element = document.head.querySelector(selector);
  if (!element) {
    element = document.createElement("meta");
    document.head.appendChild(element);
  }
  Object.entries(attributes).forEach(([key, value]) => element.setAttribute(key, value));
}

export default function Seo() {
  const { pathname } = useLocation();

  useEffect(() => {
    const page = getPageMeta(pathname);
    const canonicalUrl = `${SITE_URL}${pathname === "/" ? "/" : pathname}`;
    const title = page.title || DEFAULT.title;
    const description = page.description || DEFAULT.description;

    document.title = title;
    document.documentElement.lang = "en-IN";
    setMeta('meta[name="description"]', { name: "description", content: description });
    setMeta('meta[name="keywords"]', { name: "keywords", content: DEFAULT.keywords });
    setMeta('meta[name="robots"]', { name: "robots", content: page.noindex ? "noindex, follow" : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" });
    setMeta('meta[property="og:title"]', { property: "og:title", content: title });
    setMeta('meta[property="og:description"]', { property: "og:description", content: description });
    setMeta('meta[property="og:url"]', { property: "og:url", content: canonicalUrl });
    setMeta('meta[name="twitter:title"]', { name: "twitter:title", content: title });
    setMeta('meta[name="twitter:description"]', { name: "twitter:description", content: description });

    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", canonicalUrl);

    const schema = {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: title,
      description,
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#organization` },
    };
    let schemaElement = document.getElementById("buzz-club-page-schema");
    if (!schemaElement) {
      schemaElement = document.createElement("script");
      schemaElement.id = "buzz-club-page-schema";
      schemaElement.type = "application/ld+json";
      document.head.appendChild(schemaElement);
    }
    schemaElement.textContent = JSON.stringify(schema);
  }, [pathname]);

  return null;
}
