import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SpiderSvg, SpiderWeb } from "./Decor.jsx";

gsap.registerPlugin(ScrollTrigger);

const TECH = ["React", "Node.js", "Express", "PostgreSQL", "MongoDB", "Docker"];

export default function About() {
  const rootRef = useRef(null);
  const hangRef = useRef(null);
  const frameRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      const isMobile = window.matchMedia("(max-width: 768px)").matches;
      const drop = isMobile ? -420 : -800;

      gsap.set(".about-web", { y: -220, opacity: 0 });
      gsap.set(".about-eyebrow", { x: -48, opacity: 0, clipPath: "inset(0 100% 0 0)" });
      gsap.set(".about-heading", { y: 64, clipPath: "inset(100% 0 0 0)" });
      gsap.set(".about-copy", { y: 40, opacity: 0, rotateX: -45, transformOrigin: "50% 100%" });
      gsap.set(".tech-pill", { scale: 0.5, opacity: 0, y: 20 });
      gsap.set(hangRef.current, { y: drop, autoAlpha: 0 });

      const startAmbient = () => {
        gsap.set(hangRef.current, { transformOrigin: "top center" });
        gsap.to(hangRef.current, {
          rotate: isMobile ? 1.6 : 2.6,
          duration: 3.4,
          yoyo: true,
          repeat: -1,
          ease: "sine.inOut",
        });

        gsap.to(".about-web-left", {
          rotate: 6,
          duration: 22,
          yoyo: true,
          repeat: -1,
          ease: "sine.inOut",
        });
        gsap.to(".about-web-right", {
          rotate: -6,
          duration: 24,
          yoyo: true,
          repeat: -1,
          ease: "sine.inOut",
        });

        gsap.to(frameRef.current, {
          boxShadow: "0 18px 42px rgba(143,20,24,0.2), 0 0 34px rgba(143,20,24,0.2)",
          duration: 2,
          yoyo: true,
          repeat: -1,
          ease: "sine.inOut",
        });

        gsap.utils.toArray(".tech-pill").forEach((pill, i) => {
          gsap.to(pill, {
            y: i % 2 === 0 ? -6 : 6,
            duration: 2.4 + (i % 3) * 0.35,
            yoyo: true,
            repeat: -1,
            ease: "sine.inOut",
            delay: i * 0.12,
          });
        });
      };

      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
        scrollTrigger: {
          trigger: root,
          start: "top 72%",
          once: true,
        },
        onComplete: startAmbient,
      });

      tl.to(".about-web", {
        y: 0,
        opacity: 0.16,
        duration: 1.4,
        stagger: 0.1,
        ease: "elastic.out(0.72, 0.52)",
      })
        .to(
          ".about-eyebrow",
          { x: 0, opacity: 1, clipPath: "inset(0 0% 0 0)", duration: 0.85 },
          0.18
        )
        .to(
          ".about-heading",
          { y: 0, clipPath: "inset(0% 0 0 0)", duration: 1.05 },
          0.28
        )
        .to(
          hangRef.current,
          {
            y: 0,
            autoAlpha: 1,
            duration: 1.65,
            ease: "elastic.out(0.78, 0.48)",
          },
          0.22
        )
        .to(
          ".about-copy",
          {
            y: 0,
            opacity: 1,
            rotateX: 0,
            duration: 0.95,
            stagger: 0.15,
            ease: "back.out(1.4)",
          },
          0.55
        )
        .to(
          ".tech-pill",
          {
            scale: 1,
            opacity: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.1,
            ease: "back.out(1.5)",
          },
          0.85
        );
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={rootRef}
      className="relative scroll-mt-24 border-t border-ink/10 bg-paper py-20 md:py-28"
    >
      <div className="about-web about-web-left pointer-events-none absolute left-[-4%] top-0 z-0 w-[38vw] max-w-[420px] text-ink mix-blend-multiply">
        <div className="mx-auto h-14 w-px bg-ink/20 md:h-24" />
        <SpiderWeb className="w-full" />
      </div>
      <div className="about-web about-web-right pointer-events-none absolute right-[-6%] top-0 z-0 w-[34vw] max-w-[380px] text-ink mix-blend-multiply">
        <div className="mx-auto h-12 w-px bg-ink/20 md:h-20" />
        <SpiderWeb className="w-full" flip />
      </div>

      <div className="relative z-10 mx-auto grid max-w-7xl items-start gap-12 px-5 md:grid-cols-[0.9fr_1.1fr] md:gap-16 md:px-10">
        <div className="flex justify-center md:justify-start">
          <div ref={hangRef} className="flex flex-col items-center">
            <div className="h-24 w-px bg-ink/50 md:h-44" />
            <div
              ref={frameRef}
              className="group relative h-56 w-56 overflow-hidden rounded-full border-[10px] border-accent md:h-72 md:w-72"
              style={{
                boxShadow: "0 14px 32px rgba(143,20,24,0.12), 0 0 22px rgba(143,20,24,0.12)",
              }}
            >
              {/* Normal portrait (default) */}
              <img
                src="/profile.png"
                alt="Portrait of Mohan G"
                className="absolute inset-0 h-full w-full scale-110 object-cover object-[center_12%] grayscale transition-all duration-500 group-hover:scale-[1.12] group-hover:opacity-0"
              />
              {/* Spider-Man portrait (hover reveal) */}
              <img
                src="/image2.png"
                alt="Mohan G as Spider-Man"
                className="absolute inset-0 h-full w-full scale-110 object-cover object-[center_60%] opacity-0 grayscale transition-all duration-500 group-hover:opacity-100 group-hover:scale-[1.12] group-hover:grayscale-0"
              />
            </div>
          </div>
        </div>

        <div>
          <p className="about-eyebrow mb-5 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.32em] text-accent">
            <SpiderSvg className="h-4 w-4" />
            The person behind the work
          </p>

          <h2 className="about-heading font-serif text-5xl italic uppercase leading-[0.9] md:text-7xl">
            Built to
            <span className="block text-accent">hold weight</span>
          </h2>

          <div
            className="mt-8 max-w-xl space-y-5 font-serif text-lg leading-relaxed text-ink/80 md:text-xl"
            style={{ perspective: "1000px" }}
          >
            <p className="about-copy">
              I am Mohan G, a Computer Science student at Sapthagiri NPS University and a web
              developer based in Bengaluru. I care about interfaces that feel considered, load
              quickly, and stay readable.
            </p>
            <p className="about-copy">
              At Skillcraft Technology I built responsive pages in HTML, CSS and JavaScript,
              shipped React features, and connected REST APIs so products could move real data —
              not just mock screens.
            </p>
            <p className="about-copy">
              Outside the editor I coach chess and badminton, and I still treat every brief like a
              problem to solve cleanly with a team.
            </p>
          </div>

          <div className="mt-10 flex flex-wrap gap-2.5">
            {TECH.map((name) => (
              <span
                key={name}
                className="tech-pill cursor-default rounded-full border border-ink/15 bg-white px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-ink shadow-[0_6px_16px_rgba(17,17,17,0.06)] transition-colors duration-200 hover:bg-accent hover:text-white hover:shadow-[0_10px_20px_rgba(143,20,24,0.18)]"
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
