import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { getPageSEO } from "../seo/pageData";

function setMeta(selector, attributes) {
  let element = document.head.querySelector(selector);
  if (!element) {
    element = document.createElement("meta");
    document.head.appendChild(element);
  }
  Object.entries(attributes).forEach(([key, value]) => element.setAttribute(key,value));
}
export default function Seo() {
  const { pathname } = useLocation();
  useEffect(() => {
    const page = getPageSEO(pathname);
    document.title = page.title;
    document.documentElement.lang = "en-IN";
    const pairs = [["name","description",page.description],["name","robots",page.robots],["property","og:title",page.title],["property","og:description",page.description],["name","twitter:title",page.title],["name","twitter:description",page.description]];
    if(page.canonical) pairs.push(["property","og:url",page.canonical]);
    else document.head.querySelector('meta[property="og:url"]')?.remove();
    for (const [attr,key,value] of pairs) setMeta(`meta[${attr}="${key}"]`,{[attr]:key,content:value});
    let canonical = document.head.querySelector('link[rel="canonical"]');
    if(page.canonical){
      if(!canonical){canonical=document.createElement("link");canonical.rel="canonical";document.head.appendChild(canonical);}
      canonical.href=page.canonical;
    } else canonical?.remove();
    let json = document.getElementById("buzz-club-page-schema");
    if(!json){json=document.createElement("script");json.id="buzz-club-page-schema";json.type="application/ld+json";document.head.appendChild(json);}
    json.textContent=JSON.stringify(page.schema);
  }, [pathname]);
  return null;
}
