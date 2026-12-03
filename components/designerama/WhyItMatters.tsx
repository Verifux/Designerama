import { RevealOnScroll } from "@/components/shared/RevealOnScroll";
import { Accordion } from "@/components/shared/Accordion";
import { whyItMatters } from "@/lib/content/designerama";

export function WhyItMatters() {
  return (
    <section
      className="relative overflow-hidden border-t border-line backdrop-blur-[2px]"
      style={{ background: "color-mix(in srgb, var(--paper) 68%, transparent)" }}
    >
      <div aria-hidden="true" className="why-ambient-a" />
      <div aria-hidden="true" className="why-ambient-b" />
      <div className="relative mx-auto max-w-container px-6 py-20 sm:px-8 sm:py-28">
        <Accordion
          defaultOpen={false}
          header={
            <RevealOnScroll y={16} duration={0.6} className="max-w-2xl pr-16 sm:pr-20">
              <p className="eyebrow mb-4 !text-accent-text">{whyItMatters.eyebrow}</p>
              <h2 className="text-[clamp(28px,4vw,48px)] font-bold leading-[1.2] tracking-[-0.005em]">
                {whyItMatters.heading}{" "}
                <span className="text-accent">{whyItMatters.headingAccent}</span>
              </h2>
            </RevealOnScroll>
          }
        >
          <p className="mt-6 max-w-xl text-[17px] leading-[1.8] tracking-[0.01em] text-ink-dim">{whyItMatters.body}</p>
          <a
            href={whyItMatters.cta.href}
            className="mt-6 inline-flex items-center gap-2 font-sans text-[11px] uppercase tracking-[0.08em] text-accent-text transition-colors hover:opacity-80"
          >
            {whyItMatters.cta.label}
            <span aria-hidden="true">→</span>
          </a>
        </Accordion>
      </div>
    </section>
  );
}
