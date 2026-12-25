// Build-time rendering of the exact route components used by the browser.
// No user-agent sniffing, no hidden keyword text, no alternate crawler-only page.
// Uses Babel already installed by CRA; no new runtime dependency or browser download.
const fs = require("fs");
const path = require("path");
const babel = require("@babel/core");
const src = path.join(__dirname,"..","src");
const build = path.join(__dirname,"..","build");
const Module = require("module");
const oldJS = Module._extensions[".js"];
function compile(mod,filename) {
  if (!filename.startsWith(src+path.sep)) return oldJS(mod,filename);
  const result=babel.transformSync(fs.readFileSync(filename,"utf8"),{
    filename,babelrc:false,configFile:false,
    plugins:[["@babel/plugin-transform-react-jsx",{runtime:"automatic"}],"@babel/plugin-transform-modules-commonjs"]
  });
  return mod._compile(result.code,filename);
}
Module._extensions[".js"]=compile;
Module._extensions[".jsx"]=compile;
Module._extensions[".css"]=()=>{};
const React=require("react");
const {renderToString}=require("react-dom/server");
const {StaticRouter}=require("react-router-dom");
const {SiteContent}=require(path.join(src,"App.js"));
const {PUBLIC_PATHS,getPageSEO,SITE_URL}=require(path.join(src,"seo/pageData.js"));
const template=fs.readFileSync(path.join(build,"index.html"),"utf8");
const escape=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
function replaceMeta(doc,attr,name,value){
  const rx=new RegExp('<meta\\b(?=[^>]*\\b'+attr+'=["\\\']'+name+'["\\\'])[^>]*>',"i");
  const tag=value==null?"":'<meta '+attr+'="'+name+'" content="'+escape(value)+'">';
  return rx.test(doc)?doc.replace(rx,()=>tag):tag?doc.replace("</head>",()=>tag+"</head>"):doc;
}
function makeDocument(route) {
  const page=getPageSEO(route);
  let markup=renderToString(React.createElement(StaticRouter,{location:route},React.createElement(SiteContent)));
  if(!markup.includes('id="main-content"') || !/<h1[ >]/.test(markup)) throw new Error("Missing primary rendered content for "+route);
  let html=template.replace(/<title>[\s\S]*?<\/title>/i,()=>"<title>"+escape(page.title)+"</title>");
  for(const [attr,name,value] of [["name","description",page.description],["name","robots",page.robots],["property","og:title",page.title],["property","og:description",page.description],["property","og:url",page.canonical],["name","twitter:title",page.title],["name","twitter:description",page.description]]) html=replaceMeta(html,attr,name,value);
  const canonical=page.canonical?'<link rel="canonical" href="'+escape(page.canonical)+'">':"";
  html=html.replace(/<link\b(?=[^>]*\brel=["']canonical["'])[^>]*>/i,()=>canonical);
  html=html.replace("</head>",()=>'<script id="buzz-club-page-schema" type="application/ld+json">'+JSON.stringify(page.schema).replace(/</g,"\\u003c")+"</script></head>");
  if(!/<div id=["']root["']><\/div>/.test(html)) throw new Error("CRA template root missing");
  html=html.replace(/<div id=["']root["']><\/div>/,()=>'<div id="root">'+markup+'</div>');
  return html;
}
for(const route of PUBLIC_PATHS){
  const target=route==="/"?path.join(build,"index.html"):path.join(build,route.slice(1)+".html");
  fs.mkdirSync(path.dirname(target),{recursive:true});
  const html=makeDocument(route); fs.writeFileSync(target,html);
  console.log("Prerendered",route,Buffer.byteLength(html));
}
// Keep a distinct non-indexable static 404; the Vercel static host serves it with HTTP 404.
fs.writeFileSync(path.join(build,"404.html"),makeDocument("/404"));
const sitemap=PUBLIC_PATHS.filter(p=>!getPageSEO(p).noindex).map(p=>"  <url><loc>"+SITE_URL+p+"</loc></url>").join("\n");
fs.writeFileSync(path.join(build,"sitemap.xml"),'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+sitemap+'\n</urlset>\n');
console.log("Prerender complete",PUBLIC_PATHS.length,"routes plus 404");
