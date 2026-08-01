import React from "react";
import { Link, useParams, Navigate } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import PageShell from "../components/PageShell";
import Reveal from "../components/Reveal";
import { BLOG_POSTS, POST_BODIES } from "../mock/mock";

function Hero({ post }) {
  return (
    <section className="section pb-8">
      <Reveal>
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 text-sm text-white/50 hover:text-[#8b4dff] transition-colors"
        >
          <ArrowLeft size={14} /> All articles
        </Link>
        <div className="flex flex-wrap items-center gap-3 mt-8 text-sm text-white/50">
          <span className="text-[#8b4dff]">{post.tag}</span>
          <span>·</span>
          <span>{post.date}</span>
          <span>·</span>
          <span>{post.read} read</span>
        </div>
        <h1 className="heading-lg mt-6 max-w-4xl">{post.title}</h1>
        <p className="mt-8 max-w-2xl text-white/70 text-lg leading-relaxed">{post.excerpt}</p>
        <div className="mt-8 text-white/50 text-sm">by {post.author}</div>
      </Reveal>

      <Reveal delay={0.08}>
        <div className="relative aspect-[16/8] rounded-[32px] overflow-hidden border border-[#242842] mt-12">
          <img src={post.image} alt={post.title} className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
        </div>
      </Reveal>
    </section>
  );
}

function Block({ block }) {
  if (block.type === "h2") {
    return <h2 className="heading-md mt-14 mb-5">{block.text}</h2>;
  }
  if (block.type === "quote") {
    return (
      <blockquote className="my-12 border-l-2 border-[#8b4dff] pl-6 md:pl-8">
        <p className="font-display text-xl md:text-3xl leading-snug">{block.text}</p>
      </blockquote>
    );
  }
  if (block.type === "list") {
    return (
      <ul className="my-8 flex flex-col gap-3">
        {block.items.map((item) => (
          <li key={item} className="flex items-start gap-3 text-white/75 text-lg leading-relaxed">
            <span className="mt-1.5 w-5 h-5 rounded-full bg-[#8b4dff]/15 flex items-center justify-center shrink-0">
              <Check size={12} className="text-[#8b4dff]" />
            </span>
            {item}
          </li>
        ))}
      </ul>
    );
  }
  return <p className="text-white/75 text-lg leading-relaxed mb-6">{block.text}</p>;
}

function Body({ body, author }) {
  return (
    <section className="section pt-0">
      <div className="grid md:grid-cols-12 gap-10">
        <div className="md:col-span-8 md:col-start-3">
          <Reveal>
            <article>
              {body.map((block, i) => (
                <Block key={i} block={block} />
              ))}
            </article>
          </Reveal>

          <div className="divider my-14" />

          <Reveal>
            <div className="eyebrow">Written by</div>
            <div className="heading-md mt-3">{author}</div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Related({ current }) {
  const related = BLOG_POSTS.filter((p) => p.slug !== current.slug).slice(0, 3);
  return (
    <section className="section pt-0">
      <Reveal>
        <div className="eyebrow">Keep reading</div>
        <h2 className="heading-lg mt-6">More from the studio.</h2>
      </Reveal>
      <div className="grid md:grid-cols-3 gap-6 mt-12">
        {related.map((p, i) => (
          <Reveal key={p.slug} delay={i * 0.06}>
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
              <div className="heading-md mt-4 group-hover:text-[#8b4dff] transition-colors">{p.title}</div>
              <div className="text-white/50 text-sm mt-3">{p.date} · {p.read}</div>
            </Link>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.1}>
        <div className="rounded-[32px] border border-[#242842] p-10 md:p-14 flex flex-col md:flex-row items-start md:items-center justify-between gap-8 mt-14 bg-[#0b0e19]">
          <div className="heading-lg max-w-xl">Got a project that needs this thinking?</div>
          <Link to="/contact" className="btn-primary">
            Talk to us <ArrowUpRight size={16} />
          </Link>
        </div>
      </Reveal>
    </section>
  );
}

export default function BlogPost() {
  const { slug } = useParams();
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  const body = POST_BODIES[slug];

  if (!post || !body) return <Navigate to="/blog" replace />;

  return (
    <PageShell>
      <Hero post={post} />
      <Body body={body} author={post.author} />
      <Related current={post} />
    </PageShell>
  );
}
