import { RevealOnScroll, RevealGroup, RevealItem } from "@/components/shared/RevealOnScroll";
import { sections } from "@/lib/content/design-intelligence";

function SectionHeader({ eyebrow, heading, body }: { eyebrow: string; heading: string; body: string }) {
  return (
    <RevealOnScroll y={16} duration={0.6} className="max-w-2xl">
      <p className="eyebrow mb-4">{eyebrow}</p>
      <h2 className="text-[clamp(26px,3.6vw,44px)] leading-[1.04] tracking-[-0.01em]">{heading}</h2>
      <p className="mt-4 text-[17px] leading-[1.8] tracking-[0.01em] text-ink-dim">{body}</p>
    </RevealOnScroll>
  );
}

export function DesignIntelligenceSections() {
  return (
    <>
      {sections.map((section) => (
        <section key={section.id} id={section.id} className="border-b border-line">
          <div className="relative mx-auto max-w-container px-6 py-16 sm:px-8 sm:py-24">
            <SectionHeader eyebrow={section.eyebrow} heading={section.heading} body={section.body} />
            {section.stages && (
              <RevealGroup amount={0.12} className="mt-10 sm:mt-12">
                {section.stages.map((s, si) => (
                  <RevealItem key={s.id} y={16}>
                    <div
                      className={`grid grid-cols-[72px_1fr] items-baseline gap-5 border-t border-line py-[22px] sm:grid-cols-[100px_200px_1fr] sm:gap-7 ${
                        si === section.stages.length - 1 ? "border-b" : ""
                      }`}
                    >
                      <div className="font-display text-[clamp(20px,2.4vw,26px)] font-black leading-none tracking-[-0.01em] text-accent">
                        {s.label}
                      </div>
                      <h3 className="text-[15px] font-bold uppercase leading-[1.2] tracking-[0.02em]">{s.name}</h3>
                      <p className="col-span-2 mt-2 max-w-[56ch] text-[15.5px] leading-[1.7] tracking-[0.01em] text-ink-dim sm:col-span-1 sm:mt-0">
                        {s.job}
                      </p>
                    </div>
                  </RevealItem>
                ))}
              </RevealGroup>
            )}
          </div>
        </section>
      ))}
    </>
  );
}
