import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const ITEMS = [
  {
    index: "01",
    title: "Skillcraft Technology",
    role: "Web Developer Intern · 2026",
    body: "Responsive pages, React applications, REST integrations, and performance work across collaborative Git workflows.",
  },
  {
    index: "02",
    title: "5+ Hackathons",
    role: "Builder · teammate · pitch",
    body: "Shipped working demos under tight clocks across five-plus hackathons — scoping fast, pairing on React and APIs, and standing up to present what actually runs, not just what is on the slides.",
  },
  {
    index: "03",
    title: "2+ Project Expos",
    role: "Shortlisted",
    body: "Shortlisted at two-plus project expos for prototypes that survived public review: a clear problem, a working build, and a walkthrough judges could follow without extra explanation.",
  },
];

export default function Work() {
  const rootRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      gsap.set(".work-head", { y: 36, opacity: 0, clipPath: "inset(100% 0 0 0)" });
      gsap.set(".work-card", { y: 48, opacity: 0 });

      gsap
        .timeline({
          scrollTrigger: {
            trigger: root,
            start: "top 75%",
            once: true,
          },
        })
        .to(".work-head", { y: 0, opacity: 1, clipPath: "inset(0% 0 0 0)", duration: 0.95, ease: "power3.out" })
        .to(".work-card", {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.12,
          ease: "power3.out",
        }, 0.15);
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section id="work" ref={rootRef} className="scroll-mt-24 border-t border-ink/10 bg-mist/50 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <p className="work-head text-[11px] font-semibold uppercase tracking-[0.32em] text-accent">
          Selected experience
        </p>
        <h2 className="work-head mt-4 font-serif text-5xl italic uppercase md:text-7xl">
          Threads of work
        </h2>

        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {ITEMS.map((item) => (
            <article
              key={item.index}
              className="work-card group border border-ink/10 bg-paper p-7 transition-transform duration-200 hover:-translate-y-1"
            >
              <p className="text-[11px] uppercase tracking-[0.28em] text-ink/40">{item.index}</p>
              <h3 className="mt-6 font-display text-2xl font-bold leading-tight">{item.title}</h3>
              <p className="mt-2 text-[11px] uppercase tracking-[0.18em] text-accent">{item.role}</p>
              <p className="mt-5 font-serif text-lg leading-relaxed text-ink/75">{item.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
