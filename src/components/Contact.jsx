import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import LegalDialog from "./LegalDialog.jsx";

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const rootRef = useRef(null);
  const dialogRef = useRef(null);
  const [legalTab, setLegalTab] = useState("ip");

  const openLegal = (tab) => {
    setLegalTab(tab);
    dialogRef.current?.showModal();
  };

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
      gsap.from(".contact-photo", {
        y: 36,
        opacity: 0,
        duration: 1.0,
        ease: "power3.out",
        scrollTrigger: {
          trigger: root,
          start: "top 75%",
          once: true,
        },
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section id="contact" ref={rootRef} className="scroll-mt-24 overflow-hidden border-t border-ink/10 bg-paper pt-14 pb-20 md:pt-28 md:pb-16">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <div className="relative grid items-end gap-6 md:grid-cols-[1.15fr_0.85fr] md:gap-8">
          <div className="relative z-10 pb-6 md:pb-10">
            <div className="contact-line status-badge inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[8px] font-bold uppercase tracking-widest mb-4 md:px-3.5 md:py-1.5 md:text-[9px] md:mb-6">
              <span className="h-1.5 w-1.5 rounded-full bg-green-500 animate-pulse" />
              Open to Work · Internship · Freelance
            </div>

            <p className="contact-line text-[10px] font-semibold uppercase tracking-[0.28em] text-accent md:text-[11px] md:tracking-[0.32em]">
              Next thread
            </p>
            <h2 className="contact-line mt-3 font-serif text-4xl italic uppercase leading-[0.92] md:mt-5 md:text-7xl md:leading-[0.9]">
              Let’s make
              <span className="block text-accent">something stick</span>
            </h2>
            <p className="contact-line mt-4 max-w-lg font-serif text-lg text-ink/70 md:mt-6 md:text-xl">
              Open to full-time engineering roles, internships, and freelance projects. Let's build something epic.
            </p>

            <div className="contact-line mt-6 flex flex-wrap gap-2.5 md:mt-10 md:gap-3">
              <a
                href="https://www.linkedin.com/in/mithu-mohan-88973a320"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center rounded-full bg-accent px-5 py-2.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-white shadow-[0_10px_24px_rgba(143,20,24,0.22)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_16px_32px_rgba(143,20,24,0.28)] md:px-6 md:py-3 md:text-[11px]"
              >
                LinkedIn
              </a>
              <a
                href="tel:+918050113237"
                className="inline-flex items-center rounded-full border border-ink/20 px-5 py-2.5 text-[10px] font-semibold uppercase tracking-[0.22em] transition-all duration-200 hover:-translate-y-0.5 hover:border-accent hover:text-accent md:px-6 md:py-3 md:text-[11px]"
              >
                📞 Direct Line
              </a>
              <a
                href="#about"
                className="inline-flex items-center rounded-full border border-ink/20 px-5 py-2.5 text-[10px] font-semibold uppercase tracking-[0.22em] transition-all duration-200 hover:-translate-y-0.5 hover:border-accent hover:text-accent md:px-6 md:py-3 md:text-[11px]"
              >
                About
              </a>
            </div>
          </div>

          {/* Crouched Spider-Man cutout: behind text on mobile, right column on desktop */}
          <div className="contact-photo pointer-events-none absolute right-0 bottom-0 z-0 flex justify-end md:pointer-events-auto md:relative md:right-auto md:bottom-auto md:z-auto">
            <div className="pointer-events-none absolute bottom-6 right-8 h-[50%] w-[70%] max-w-[260px] rounded-full bg-accent/10 blur-3xl" />
            <img
              src="/image-cutout.png"
              alt="Mohan G crouched in Spider-Man pose"
              className="relative z-10 w-[180px] sm:w-[210px] md:w-[300px] lg:w-[320px] h-auto object-contain object-bottom opacity-[0.18] grayscale transition-all duration-500 hover:grayscale-0 md:opacity-100"
              style={{
                filter: "drop-shadow(0 18px 28px rgba(17,17,17,0.16))",
              }}
            />
          </div>
        </div>

        <div className="contact-line flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4 border-t border-ink/10 pt-5 text-[10px] uppercase tracking-[0.24em] text-ink/45 md:pt-8 md:tracking-[0.28em]">
          <p>© {new Date().getFullYear()} Mohan G · Bengaluru</p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <button
              type="button"
              onClick={() => openLegal("ip")}
              className="cursor-pointer uppercase tracking-[0.22em] transition-colors hover:text-accent"
            >
              Copyright &amp; IP
            </button>
            <span aria-hidden="true" className="text-ink/25">·</span>
            <button
              type="button"
              onClick={() => openLegal("a11y")}
              className="cursor-pointer uppercase tracking-[0.22em] transition-colors hover:text-accent"
            >
              Accessibility
            </button>
          </div>
          <p>Built with ❤️ &amp; Web-shooters</p>
        </div>
      </div>

      <LegalDialog activeTab={legalTab} setActiveTab={setLegalTab} dialogRef={dialogRef} />
    </section>
  );
}
