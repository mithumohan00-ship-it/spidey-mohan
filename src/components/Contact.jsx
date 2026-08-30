import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const rootRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      gsap.from(".contact-line", {
        y: 50,
        clipPath: "inset(100% 0 0 0)",
        duration: 1.05,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: root,
          start: "top 78%",
          once: true,
        },
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section id="contact" ref={rootRef} className="scroll-mt-24 border-t border-ink/10 bg-paper py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <div className="contact-line inline-flex items-center gap-2 rounded-full border border-green-500/25 bg-green-50/50 px-3.5 py-1.5 text-[9px] font-bold uppercase tracking-widest text-green-700 mb-6">
          <span className="h-1.5 w-1.5 rounded-full bg-green-500 animate-pulse" />
          Open to Work · Internship · Freelance
        </div>

        <p className="contact-line text-[11px] font-semibold uppercase tracking-[0.32em] text-accent">
          Next thread
        </p>
        <h2 className="contact-line mt-5 font-serif text-5xl italic uppercase leading-[0.9] md:text-7xl">
          Let’s make
          <span className="block text-accent">something stick</span>
        </h2>
        <p className="contact-line mt-6 max-w-lg font-serif text-xl text-ink/70">
          Open to full-time engineering roles, internships, and freelance projects. Let's build something epic.
        </p>

        <div className="contact-line mt-10 flex flex-wrap gap-3">
          <a
            href="https://www.linkedin.com/in/mithu-mohan-88973a320"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center rounded-full bg-accent px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-white shadow-[0_10px_24px_rgba(143,20,24,0.22)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_16px_32px_rgba(143,20,24,0.28)]"
          >
            LinkedIn
          </a>
          <a
            href="tel:+918050113237"
            className="inline-flex items-center rounded-full border border-ink/20 px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.22em] transition-all duration-200 hover:-translate-y-0.5 hover:border-accent hover:text-accent"
          >
            📞 Direct Line
          </a>
          <a
            href="#about"
            className="inline-flex items-center rounded-full border border-ink/20 px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.22em] transition-all duration-200 hover:-translate-y-0.5 hover:border-accent hover:text-accent"
          >
            About
          </a>
        </div>

        <div className="contact-line mt-20 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-t border-ink/5 pt-8 text-[10px] uppercase tracking-[0.28em] text-ink/35">
          <p>© {new Date().getFullYear()} Mohan G · Bengaluru</p>
          <p>Built with ❤️ & Web-shooters</p>
        </div>
      </div>
    </section>
  );
}
