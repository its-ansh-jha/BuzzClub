"""Validate first-response crawlability, links, canonical host, sitemap, metadata and JSON-LD.
Does not report search rankings or guarantee search performance.
"""
from pathlib import Path
from html.parser import HTMLParser
from xml.etree import ElementTree as ET
from urllib.parse import urlsplit
import json,re,csv,sys
BASE='https://www.buzzclub.in'
root=Path(sys.argv[1] if len(sys.argv)>1 else 'build')
out=Path(sys.argv[2]) if len(sys.argv)>2 else None
EXPECTED=['/','/services','/services/social-media-management','/services/performance-marketing','/services/video-reel-production','/services/branding-design','/services/website-landing-pages','/services/seo-content-marketing','/work','/work/chartered-commerce','/work/photon-classes','/work/swadhh-restaurant','/work/mithila-heritage','/about','/careers','/contact','/privacy-policy','/terms','/insights','/insights/seo-audit-checklist','/insights/seo-vs-google-ads','/insights/digital-marketing-budget-checklist','/insights/restaurant-social-media-content-calendar','/insights/marketing-agency-proposal-scorecard','/insights/google-business-profile-local-seo-checklist','/insights/website-development-project-brief','/insights/meta-ads-lead-quality-checklist','/insights/coaching-institute-admissions-marketing','/insights/brand-identity-design-handoff-checklist','/industries','/industries/education-marketing','/industries/restaurant-marketing','/industries/hospitality-marketing']
class HTML(HTMLParser):
 def __init__(self):
  super().__init__(convert_charrefs=True);self.title=[];self.intitle=False;self.inmain=0;self.main=[];self.h1=0;self.canon=[];self.meta={};self.ids=[];self.links=[];self.schemas=[];self.schema=None;self.ignore=0
 def handle_starttag(self,t,attrs):
  a=dict(attrs)
  if t=='title':self.intitle=True
  if t=='main':self.inmain+=1
  if t=='h1':self.h1+=1
  if t=='link' and a.get('rel')=='canonical':self.canon.append(a.get('href'))
  if t=='meta':self.meta[a.get('name') or a.get('property')]=a.get('content','')
  if t=='a' and a.get('href'):self.links.append(a['href'])
  if a.get('id'):self.ids.append(a['id'])
  if t=='script' and a.get('type')=='application/ld+json':self.schema=[]
  if t in ('script','style'):self.ignore+=1
 def handle_endtag(self,t):
  if t=='title':self.intitle=False
  if t=='main':self.inmain-=1
  if t=='script' and self.schema is not None:self.schemas.append(json.loads(''.join(self.schema)));self.schema=None
  if t in ('script','style'):self.ignore=max(0,self.ignore-1)
 def handle_data(self,d):
  if self.intitle:self.title.append(d)
  if self.schema is not None:self.schema.append(d)
  if self.inmain and not self.ignore:self.main.append(d)
rows=[];parsed={}
def check(route,test,ok,detail=''):rows.append([route,test,'PASS' if ok else 'FAIL',str(detail)])
for route in EXPECTED+['/404']:
 file=root/('index.html' if route=='/' else route[1:]+'.html')
 check(route,'HTML exists',file.exists())
 if not file.exists():continue
 p=HTML();p.feed(file.read_text());parsed[route]=p
 noindex=route in ('/privacy-policy','/terms','/404')
 canonical=[] if route=='/404' else [BASE+route]
 check(route,'Canonical exact',p.canon==canonical,p.canon)
 check(route,'Robots appropriate',('noindex' in p.meta.get('robots',''))==noindex,p.meta.get('robots'))
 check(route,'Title',bool(''.join(p.title).strip()),''.join(p.title))
 check(route,'Description',bool(p.meta.get('description')),p.meta.get('description'))
 check(route,'OG title matches',p.meta.get('og:title')==''.join(p.title))
 check(route,'OG description matches',p.meta.get('og:description')==p.meta.get('description'))
 check(route,'Twitter title matches',p.meta.get('twitter:title')==''.join(p.title))
 check(route,'One H1',p.h1==1,p.h1)
 check(route,'Actual main content before JS',len(' '.join(p.main).strip())>=80,len(' '.join(p.main)))
 check(route,'Main content anchor','main-content' in p.ids)
 check(route,'Valid schema graph',len(p.schemas)>=2,len(p.schemas))
 if route.startswith('/services/'): check(route,'Local questions rendered','local-service-questions' in p.ids)
 if route=='/services':check(route,'Local guide rendered','patna-marketing-guide' in p.ids)
 if route!='/404':
  graph=[n for s in p.schemas for n in s.get('@graph',[])]
  check(route,'WebPage schema self URL',any(n.get('@type')=='WebPage' and n.get('url')==BASE+route for n in graph))
  check(route,'Organization identifier consistent',any(n.get('@id')==BASE+'/#organization' for n in graph))
  for faq in [n for n in graph if n.get('@type')=='FAQPage']:
   content=' '.join(' '.join(p.main).split())
   for item in faq['mainEntity']:check(route,'FAQ question is present in HTML',' '.join(item['name'].split()) in content,item['name'])
titles=[''.join(p.title) for r,p in parsed.items() if r!='/404']
check('all','No duplicate titles',len(set(titles))==len(titles),len(titles))
sitemap=ET.parse(root/'sitemap.xml').getroot()
urls={e.text for e in sitemap.iter() if e.tag.endswith('}loc')}
expected={BASE+r for r in EXPECTED if r not in ('/privacy-policy','/terms')}
check('all','Sitemap exact canonical indexable URLs',urls==expected,sorted(urls^expected))
check('all','Sitemap linked in robots.txt','Sitemap: '+BASE+'/sitemap.xml' in (root/'robots.txt').read_text())
for route,p in parsed.items():
 for href in set(p.links):
  if href.startswith('/') and not href.startswith('//'):
   u=urlsplit(href)
   target=u.path.rstrip('/') or '/'
   if target in EXPECTED:check(route,'Internal public page target',target in parsed,href)
   elif not re.search(r'\.[a-z0-9]{2,5}$',target,re.I):check(route,'Unrecognized internal path',False,href)
if out:
 out.parent.mkdir(parents=True,exist_ok=True)
 with out.open('w',newline='') as f:
  w=csv.writer(f);w.writerow(['Route','Assertion','Result','Evidence']);w.writerows(rows)
failed=[r for r in rows if r[2]=='FAIL']
for f in failed[:25]:print('FAIL:',f)
print(len(rows),'assertions;',len(failed),'failed,',len(parsed),'HTML routes')
sys.exit(bool(failed))
