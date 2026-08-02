import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Search } from "lucide-react";
import PageShell from "../components/PageShell";
import Reveal from "../components/Reveal";
import { BLOG_POSTS } from "../mock/mock";

const TAGS = ["All", "Social", "Growth", "Design", "Case Study", "Craft", "Inside Buzz"];

function Header() {
  return (
    <section className="section pb-6">
      <Reveal>
        <div className="eyebrow">Journal</div>
        <h1 className="heading-xl mt-6">
          Notes from inside <span className="text-[#ffc83d]">the studio.</span>
        </h1>
        <p className="mt-8 max-w-2xl text-white/70 text-lg leading-relaxed">
          Frameworks, teardowns and honest takes on brand, growth and craft — straight from the team.
        </p>
      </Reveal>
    </section>
  );
}

function Featured() {
  const post = BLOG_POSTS[0];
  return (
    <section className="section pt-4">
      <Reveal>
        <Link to={`/blog/${post.slug}`} className="group grid md:grid-cols-12 gap-6">
          <div className="md:col-span-7 relative overflow-hidden rounded-3xl aspect-[16/10]">
            <img
              src={post.image}
              alt={post.title}
              className="absolute inset-0 w-full h-full object-cover scale-105 group-hover:scale-100 transition-transform [transition-duration:800ms]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
            <div className="absolute top-5 left-5 chip bg-black/40">Featured</div>
          </div>
          <div className="md:col-span-5 flex flex-col justify-center">
            <div className="flex items-center gap-3 text-sm text-white/50">
              <span className="text-[#ffc83d]">{post.tag}</span>
              <span>·</span>
              <span>{post.date}</span>
              <span>·</span>
              <span>{post.read}</span>
            </div>
            <h2 className="heading-lg mt-4 group-hover:text-[#ffc83d] transition-colors">
              {post.title}
            </h2>
            <p className="mt-6 text-white/70 text-lg leading-relaxed">{post.excerpt}</p>
            <div className="mt-8 inline-flex items-center gap-2 text-[#ffc83d]">
              Read the story <ArrowUpRight size={16} />
            </div>
          </div>
        </Link>
      </Reveal>
    </section>
  );
}

function Grid() {
  const [tag, setTag] = useState("All");
  const [q, setQ] = useState("");
  const filtered = BLOG_POSTS.slice(1).filter((p) => {
    const matchTag = tag === "All" || p.tag === tag;
    const matchQ = p.title.toLowerCase().includes(q.toLowerCase()) || p.excerpt.toLowerCase().includes(q.toLowerCase());
    return matchTag && matchQ;
  });

  return (
    <section className="section pt-0">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div className="flex flex-wrap gap-2">
          {TAGS.map((t) => (
            <button
              key={t}
              onClick={() => setTag(t)}
              className={`px-4 py-2 rounded-full text-sm border transition-colors ${
                tag === t
                  ? "bg-[#ffc83d] text-white border-[#ffc83d]"
                  : "border-[#242842] text-white/70 hover:border-white/40"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
        <div className="relative w-full md:w-80">
          <Search size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search articles..."
            className="w-full bg-transparent border border-[#242842] rounded-full pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:border-[#ffc83d] transition-colors"
          />
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((p, i) => (
          <Reveal key={p.id} delay={(i % 3) * 0.05}>
            <Link to={`/blog/${p.slug}`} className="group block">
              <div className="relative overflow-hidden rounded-2xl aspect-[4/3]">
                <img
                  src={p.image}
                  alt={p.title}
                  className="absolute inset-0 w-full h-full object-cover scale-105 group-hover:scale-100 transition-transform [transition-duration:800ms]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute top-4 left-4 chip bg-black/40">{p.tag}</div>
              </div>
              <div className="mt-4">
                <div className="flex items-center gap-3 text-xs text-white/50">
                  <span>{p.date}</span>
                  <span>·</span>
                  <span>{p.read}</span>
                </div>
                <div className="heading-md mt-3 group-hover:text-[#ffc83d] transition-colors">
                  {p.title}
                </div>
                <p className="text-white/60 mt-3 leading-relaxed">{p.excerpt}</p>
                <div className="text-white/50 text-sm mt-4">by {p.author}</div>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center text-white/50 py-16">No articles match your search yet.</div>
      )}
    </section>
  );
}

function Newsletter() {
  const [email, setEmail] = useState("");
  const [ok, setOk] = useState(false);
  const onSubmit = (e) => {
    e.preventDefault();
    if (!email) return;
    setOk(true);
    setEmail("");
    setTimeout(() => setOk(false), 4000);
  };
  return (
    <section className="section pt-0">
      <Reveal>
        <div className="rounded-[32px] border border-[#242842] p-10 md:p-16 grid md:grid-cols-12 gap-8 items-center bg-[#0b0e19]">
          <div className="md:col-span-7">
            <div className="eyebrow">The buzz, delivered</div>
            <h2 className="heading-lg mt-4">One email, once a month. No fluff.</h2>
            <p className="mt-6 text-white/70 leading-relaxed max-w-xl">
              Playbooks we're testing, teardowns of campaigns we admire, and the occasional strong opinion. That's it.
            </p>
          </div>
          <form onSubmit={onSubmit} className="md:col-span-5 flex flex-col gap-3">
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                className="flex-1 bg-black/40 border border-[#242842] rounded-full px-5 py-3 text-sm focus:outline-none focus:border-[#ffc83d] transition-colors"
              />
              <button type="submit" className="btn-primary">Subscribe</button>
            </div>
            {ok && (
              <div className="text-sm text-[#ffc83d]">You're in. Check your inbox.</div>
            )}
          </form>
        </div>
      </Reveal>
    </section>
  );
}

export default function Blog() {
  return (
    <PageShell>
      <Header />
      <Featured />
      <Grid />
      <Newsletter />
    </PageShell>
  );
}
