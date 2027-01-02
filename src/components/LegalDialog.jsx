import { useEffect, useRef } from "react";

export default function LegalDialog({ activeTab, setActiveTab, dialogRef }) {
  const pressedOutsideRef = useRef(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = "";
    };
    dialog.addEventListener("close", handleClose);

    // Light-dismiss fallback for browsers without <dialog closedby> (e.g. Safari)
    let onPointerDown;
    let onPointerUp;
    if (!("closedBy" in HTMLDialogElement.prototype)) {
      const outside = (e) => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      onPointerDown = (e) => {
        pressedOutsideRef.current = outside(e);
      };
      onPointerUp = (e) => {
        if (pressedOutsideRef.current && outside(e)) {
          dialog.close();
        }
        pressedOutsideRef.current = false;
      };
      dialog.addEventListener("pointerdown", onPointerDown);
      dialog.addEventListener("pointerup", onPointerUp);
    }

    return () => {
      dialog.removeEventListener("close", handleClose);
      if (onPointerDown) dialog.removeEventListener("pointerdown", onPointerDown);
      if (onPointerUp) dialog.removeEventListener("pointerup", onPointerUp);
    };
  }, [dialogRef]);

  const year = new Date().getFullYear();

  return (
    <dialog
      ref={dialogRef}
      id="legal-dialog"
      closedby="any"
      aria-labelledby="legal-dialog-title"
      className="m-auto w-[min(92vw,680px)] max-h-[85svh] overflow-y-auto rounded-[4px] border border-ink/15 bg-surface p-0 text-ink shadow-[0_24px_64px_rgba(0,0,0,0.28)]"
    >
      <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-ink/10 bg-surface px-6 py-5 md:px-8">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-accent">
            Notices &amp; Standards
          </p>
          <h1 id="legal-dialog-title" className="mt-1 font-serif text-3xl italic uppercase leading-tight md:text-4xl">
            {activeTab === "ip" ? "Copyright & IP" : "Accessibility"}
          </h1>
        </div>
        <form method="dialog">
          <button
            type="submit"
            autoFocus
            aria-label="Close dialog"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-ink/15 text-ink transition-colors duration-200 hover:border-accent hover:text-accent"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </form>
      </div>

      {/* Section tabs */}
      <div className="flex gap-2 border-b border-ink/10 px-6 py-3 md:px-8" role="tablist" aria-label="Statement sections">
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "ip"}
          onClick={() => setActiveTab("ip")}
          className={`cursor-pointer rounded-full px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] transition-colors ${
            activeTab === "ip"
              ? "bg-accent text-white"
              : "border border-ink/15 text-ink/70 hover:border-accent hover:text-accent"
          }`}
        >
          Copyright &amp; IP
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "a11y"}
          onClick={() => setActiveTab("a11y")}
          className={`cursor-pointer rounded-full px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] transition-colors ${
            activeTab === "a11y"
              ? "bg-accent text-white"
              : "border border-ink/15 text-ink/70 hover:border-accent hover:text-accent"
          }`}
        >
          Accessibility
        </button>
      </div>

      <div className="space-y-6 px-6 py-6 font-serif text-base leading-relaxed text-ink/80 md:px-8 md:text-lg">
        {activeTab === "ip" ? (
          <>
            <section>
              <h2 className="font-display text-xs font-bold uppercase tracking-[0.22em] text-ink">
                Ownership &amp; Copyright
              </h2>
              <p className="mt-2">
                © {year} Mohan G. All original text, layout code, project summaries, and personal
                photographs published on this portfolio are the property of Mohan G unless noted
                otherwise.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xs font-bold uppercase tracking-[0.22em] text-ink">
                Reuse Permissions
              </h2>
              <p className="mt-2">
                You may view, share links to, and reference this site for hiring, collaboration, or
                educational evaluation. Please do not copy, republish, or redistribute personal
                photos, branding, or the site design as your own template without prior written
                permission. Source code in linked public GitHub repositories is governed by each
                repository’s respective license where specified.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xs font-bold uppercase tracking-[0.22em] text-ink">
                Attribution Expectations
              </h2>
              <p className="mt-2">
                When quoting project details, screenshots, or demos from this portfolio, please
                credit <strong>Mohan G</strong> clearly and include a direct link back to this site
                or the relevant GitHub repository.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xs font-bold uppercase tracking-[0.22em] text-ink">
                Third-Party Marks
              </h2>
              <p className="mt-2">
                The Spider-Man aesthetic is used solely as a creative personal portfolio theme.
                Spider-Man and related trademarks belong to their respective rights holders, and
                this site is not affiliated with or endorsed by Marvel Entertainment or Sony
                Pictures.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xs font-bold uppercase tracking-[0.22em] text-ink">
                Permissions &amp; Inquiries
              </h2>
              <p className="mt-2">
                For reuse requests, credits, or intellectual property inquiries, reach out via the
                LinkedIn profile or direct phone line listed in the Contact section.
              </p>
            </section>
          </>
        ) : (
          <>
            <section>
              <h2 className="font-display text-xs font-bold uppercase tracking-[0.22em] text-ink">
                Accessibility Commitment
              </h2>
              <p className="mt-2">
                This portfolio aims to be readable, navigable, and usable across desktops, tablets,
                and mobile devices, including with keyboard navigation, screen readers, and light
                or dark color preferences.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xs font-bold uppercase tracking-[0.22em] text-ink">
                Conformance Target
              </h2>
              <p className="mt-2">
                Design and markup target <strong>WCAG 2.1 Level AA</strong> guidelines (self-assessed
                and continuously refined; not an independently certified audit).
              </p>
            </section>

            <section>
              <h2 className="font-display text-xs font-bold uppercase tracking-[0.22em] text-ink">
                Measures Implemented
              </h2>
              <ul className="mt-2 list-disc space-y-1.5 pl-5">
                <li>Semantic HTML landmarks, headings, and descriptive image alt text.</li>
                <li>Full keyboard access with native dialog focus management and Esc dismissal.</li>
                <li>Light and dark themes respecting system preference with manual toggle override.</li>
                <li>Responsive mobile layouts and clearly labeled interactive icon buttons.</li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-xs font-bold uppercase tracking-[0.22em] text-ink">
                Known Limitations &amp; Feedback
              </h2>
              <p className="mt-2">
                Scroll-linked motion in the Projects card stack and GSAP entrance reveals may not
                fully satisfy every reduced-motion preference yet. External demos and GitHub pages
                are governed separately. If you run into an accessibility barrier, please contact
                Mohan G via LinkedIn or the direct line and mention the section and browser used.
              </p>
            </section>
          </>
        )}
      </div>

      <div className="flex items-center justify-between border-t border-ink/10 px-6 py-4 text-[10px] uppercase tracking-[0.2em] text-ink/50 md:px-8">
        <span>Updated {year}</span>
        <form method="dialog">
          <button
            type="submit"
            className="cursor-pointer font-semibold uppercase tracking-[0.18em] text-accent transition-opacity hover:opacity-75"
          >
            Done
          </button>
        </form>
      </div>
    </dialog>
  );
}
