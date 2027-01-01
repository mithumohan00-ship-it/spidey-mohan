import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const ITEMS = [
  {
    index: "01",
    title: "2+ Web Technology Internships",
    role: "Skillcraft Technology · 2026",
    body: "Responsive pages, React applications, REST integrations, and performance work across collaborative Git workflows.",
  },
  {
    index: "02",
    title: "7+ Hackathons",
    role: "Builder · teammate · pitch",
    body: "Shipped working demos under tight clocks across seven-plus hackathons — scoping fast, pairing on React and APIs, and standing up to present what actually runs, not just what is on the slides.",
  },
  {
    index: "03",
    title: "5+ Project Expos",
    role: "Shortlisted",
    body: "Shortlisted at five-plus project expos for prototypes that survived public review: a clear problem, a working build, and a walkthrough judges could follow without extra explanation.",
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
    <section id="work" ref={rootRef} className="scroll-mt-24 border-t border-ink/10 bg-mist/50 py-14 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <p className="work-head text-[10px] font-semibold uppercase tracking-[0.28em] text-accent md:text-[11px] md:tracking-[0.32em]">
          Selected experience
        </p>
        <h2 className="work-head mt-3 font-serif text-4xl italic uppercase md:mt-4 md:text-7xl">
          Threads of work
        </h2>

        <div className="mt-8 grid gap-4 md:mt-14 md:grid-cols-3">
          {ITEMS.map((item) => (
            <article
              key={item.index}
              className="work-card group border border-ink/10 bg-paper p-5 transition-transform duration-200 hover:-translate-y-1 md:p-7"
            >
              <p className="text-[11px] uppercase tracking-[0.28em] text-ink/40">{item.index}</p>
              <h3 className="mt-4 font-display text-xl font-bold leading-tight md:mt-6 md:text-2xl">{item.title}</h3>
              <p className="mt-2 text-[10px] uppercase tracking-[0.18em] text-accent md:text-[11px]">{item.role}</p>
              <p className="mt-4 font-serif text-base leading-relaxed text-ink/75 md:mt-5 md:text-lg">{item.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
