import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SpiderSvg, SpiderWeb } from "./Decor.jsx";

gsap.registerPlugin(ScrollTrigger);

const STARTUPS = [
  {
    index: "01",
    name: "webbnest.co",
    category: "Web Agency",
    summary:
      "A web agency crafting fast, modern websites, brand-first interfaces, and custom digital builds for businesses ready to stand out online.",
    tags: ["Web Design", "Development", "Branding"],
    url: "https://webbnest.vercel.app/",
    ctaLabel: "Visit Site",
  },
  {
    index: "02",
    name: "NFC Portfolio",
    category: "NFC-Enabled Portfolio Cards",
    summary:
      "Smart NFC-enabled portfolio cards that turn a single tap into an instant digital identity — bridging physical networking with shareable web profiles.",
    tags: ["NFC", "Smart Cards", "Portfolio Tech"],
  },
  {
    index: "03",
    name: "marine.com",
    category: "AI Decision-Making App",
    summary:
      "An AI-enabled decision-making app built to distill complex inputs into clear, structured guidance for faster and smarter calls.",
    tags: ["AI", "Decision Support", "Web App"],
    statusLabel: "Arriving Soon",
  },
];

export default function Startups() {
  const rootRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      gsap.set(".startup-head", { y: 36, opacity: 0, clipPath: "inset(100% 0 0 0)" });
      gsap.set(".startup-card", { y: 48, opacity: 0 });

      gsap
        .timeline({
          scrollTrigger: {
            trigger: root,
            start: "top 75%",
            once: true,
          },
        })
        .to(".startup-head", {
          y: 0,
          opacity: 1,
          clipPath: "inset(0% 0 0 0)",
          duration: 0.95,
          stagger: 0.08,
          ease: "power3.out",
        })
        .to(
          ".startup-card",
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            stagger: 0.12,
            ease: "power3.out",
          },
          0.18
        );
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="startups"
      ref={rootRef}
      className="relative scroll-mt-24 overflow-hidden border-t border-ink/10 bg-mist/50 py-14 md:py-28"
    >
      {/* Subtle decorative web */}
      <div className="pointer-events-none absolute -right-24 -top-16 z-0 w-[55vw] max-w-[440px] text-ink/[0.06]">
        <SpiderWeb className="w-full" flip />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 md:px-10">
        <p className="startup-head flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.28em] text-accent md:text-[11px] md:tracking-[0.32em]">
          <SpiderSvg className="h-4 w-4" />
          Ventures &amp; ideas
        </p>
        <h2 className="startup-head mt-3 font-serif text-4xl italic uppercase leading-[0.92] md:mt-4 md:text-7xl md:leading-[0.9]">
          Startups
        </h2>
        <p className="startup-head mt-3 max-w-xl font-serif text-lg text-ink/70 md:mt-4 md:text-xl">
          Products and agencies I’m building beyond coursework and client briefs.
        </p>

        <div className="mt-8 grid gap-4 md:mt-14 md:grid-cols-3">
          {STARTUPS.map((startup) => (
            <article
              key={startup.index}
              className="startup-card group relative flex flex-col justify-between overflow-hidden border border-ink/10 bg-paper p-5 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-[0_18px_40px_rgba(143,20,24,0.08)] md:p-7"
            >
              {/* Crimson top accent bar on hover */}
              <div className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-accent transition-transform duration-300 group-hover:scale-x-100" />

              <div>
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[11px] uppercase tracking-[0.28em] text-ink/40">
                    {startup.index}
                  </p>
                  <span className="rounded-[2px] bg-accent/10 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.18em] text-accent">
                    Founder
                  </span>
                </div>

                <h3 className="mt-5 font-display text-2xl font-bold tracking-tight text-ink transition-colors duration-200 group-hover:text-accent md:mt-6 md:text-[26px]">
                  {startup.name}
                </h3>
                <p className="mt-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-accent md:text-[11px]">
                  {startup.category}
                </p>

                <p className="mt-4 font-serif text-base leading-relaxed text-ink/75 md:mt-5 md:text-lg">
                  {startup.summary}
                </p>
              </div>

              <div>
                <div className="mt-6 flex flex-wrap gap-1.5 md:mt-7">
                  {startup.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-[2px] border border-ink/10 bg-white/70 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.14em] text-ink/70"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {startup.url && (
                  <a
                    href={startup.url}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full border border-accent bg-accent/5 px-4 py-2.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-accent transition-all duration-200 hover:bg-accent hover:text-white"
                  >
                    {startup.ctaLabel || "Visit Site"}
                    <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5h5m0 0v5m0-5L10 14" />
                    </svg>
                  </a>
                )}

                {!startup.url && startup.statusLabel && (
                  <span className="mt-5 inline-flex w-full cursor-default items-center justify-center gap-2 rounded-full border border-ink/10 bg-black/5 px-4 py-2.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-ink/45">
                    {startup.statusLabel}
                  </span>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
