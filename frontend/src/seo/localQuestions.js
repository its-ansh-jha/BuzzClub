// Business-intent questions, added to existing service routes rather than duplicate location pages.
export const AGENCY_QUESTIONS = [
  {q:"How do I choose the best digital marketing agency in Patna for my business?",a:"Start with the business outcome: enquiries, store visits, admissions or sales. Ask each agency to show relevant work, explain its strategy for your customers, define what is included in the monthly scope and show how it will measure results. A good fit is a team that can connect creative decisions to your business goals, with clear reporting and ownership."},
  {q:"What digital marketing services can Buzz Club manage for a Patna business?",a:"Our Patna-based team brings social media management, campaign strategy, video and Reel production, performance marketing, branding, website design and SEO together. We can discuss a focused service or a combined plan around your business, audience and budget."},
  {q:"Can a business outside Patna work with Buzz Club?",a:"Yes. Our studio is based in Digha, Patna, and we work with brands beyond the city. We plan the production needs, approval process and reporting cadence with you, including whether a shoot needs an on-location team."},
  {q:"How much does a digital marketing agency in Patna cost?",a:"Pricing depends on your scope, the original creative production required, websites or landing pages, and whether SEO or managed advertising is included. Compare written proposals that separate actual media spend and third-party costs from agency work. Buzz Club can discuss the scope and provide a project-specific quote."},
  {q:"What should I prepare before requesting a marketing proposal?",a:"Share your website and social profiles, the audience you serve, what you want to improve, and your approximate budget and timing. We can use that to recommend a realistic scope and explain what would be measured."},
];
export const LOCAL_SERVICE_QUESTIONS = {
 "social-media-management":[
  {q:"What does social media management in Patna include?",a:"Our social media service brings together planning, platform-specific content, Reel and carousel production, publishing, community management and monthly reporting. The content calendar is planned around your brand, customers and campaign priorities."},
  {q:"Can Buzz Club plan Instagram and Facebook content for restaurants or coaching institutes?",a:"We can build a content plan around real customer questions, your offerings and the moments that matter to your audience. For hospitality this might include the food, atmosphere and visit details; for education it may include course information, classroom content and admission enquiries."},
  {q:"How do we measure social media marketing beyond follower count?",a:"We start with the goal. Reach and saves help explain what gets attention; relevant profile visits, enquiries and campaign conversions help assess how that attention supports the business. The agreed reports distinguish those signals."}
 ],
 "performance-marketing":[
  {q:"What should a Patna business prepare for Meta Ads?",a:"Confirm the offer, target audience, conversion action, budget and whether enquiries will go to a form, landing page, call or messaging channel. Creative and tracking need to be aligned before scaling spend."},
  {q:"How do Meta Ads and Google Ads differ?",a:"Meta campaigns help introduce an offer through creative and audience targeting. Google Search campaigns can meet people already searching for a product or service. The best mix depends on your audience, business goal, creative and budget."},
  {q:"How does a performance marketing agency report ad results?",a:"Look for a clear breakdown of spend, relevant conversion events, cost per result, creative performance and testing decisions. The reporting should explain what the numbers mean and which changes follow from them."}
 ],
 "video-reel-production":[
  {q:"What is included in a Reel production project in Patna?",a:"A typical planned production starts with the message and format, then covers concept, script, filming, editing and platform-ready exports. The number of videos, locations and production requirements are agreed with your brand."},
  {q:"How can a restaurant or an education brand plan a video shoot?",a:"Prepare the products or topics to feature, any people who need to appear, permissions for the shoot and a list of customer questions to answer. A production plan can capture several useful formats from one organized shoot."},
  {q:"Can the same footage support Instagram, Facebook and paid campaigns?",a:"Often it can, when the shoot is planned for multiple formats and placements. We discuss framing, duration, captions and edits for the intended audiences rather than assuming one version suits every channel."}
 ],
 "branding-design":[
  {q:"What is the difference between a logo and a complete brand identity?",a:"A logo identifies your business. A broader identity includes colors, typography, graphic language, art direction and rules for consistent use across design, video, digital and printed materials."},
  {q:"What should a business share before hiring a graphic design agency in Patna?",a:"Share your audience, existing brand assets, examples of your preferred style, required formats and the message each creative needs to communicate. This helps keep the design cohesive and useful."},
  {q:"Can Buzz Club maintain the same brand look across monthly social creatives?",a:"Brand guidelines and reusable design systems can help your social content, campaigns, presentations and collateral share a recognizable visual identity. We plan those systems around the brand rather than changing its style with every graphic."}
 ],
 "website-landing-pages":[
  {q:"What should a local business website include?",a:"A clear description of the business, service information, relevant work, a trustworthy contact path and a mobile-friendly experience are practical essentials. Local businesses should also keep address and contact details consistent with their business listings."},
  {q:"When should I use a landing page instead of a full website?",a:"A landing page works well for one campaign, offer or enquiry goal. A website serves multiple needs, including service discovery, credibility and organic search. A campaign can combine both without duplicating the same content."},
  {q:"What should I ask a website design company in Patna about SEO?",a:"Ask whether important pages can be crawled, whether each has its own clear title and content, how redirects will be handled and whether the site supports mobile navigation, analytics and future updates."}
 ],
 "seo-content-marketing":[
  {q:"What does local SEO for a Patna business involve?",a:"Local SEO connects useful website content, consistent business details, appropriate Google Business Profile information, crawlable service pages and relevant local references. We also look at what customers search for in your market."},
  {q:"How do I choose an SEO company in Patna without risking my existing rankings?",a:"Ask for a baseline of existing pages and search performance, a prioritized audit, a plan to preserve URLs and relevant backlinks, testing before major releases, and transparent monitoring after changes. Avoid providers promising guaranteed first positions or undisclosed link schemes."},
  {q:"What affects SEO pricing for a business in India?",a:"The existing website, number of important pages, technical issues, local competition, content needs and reporting scope all affect the work required. Ask for the starting audit, what will be implemented, who owns the content and accounts, and what is excluded from recurring fees. Comparing these details is more useful than comparing the lowest monthly price."},
  {q:"How do we measure SEO improvement?",a:"We separate impressions, clicks, average search position, relevant enquiries and technical health. Google Search Console can help establish actual visibility; keyword tools are useful estimates for research, not proof of your ranking or future results."}
 ]
};
export const getLocalServiceFAQs=slug=>LOCAL_SERVICE_QUESTIONS[slug]||[];
