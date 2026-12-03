import type { Metadata } from "next";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import { AmbientDots } from "@/components/shared/AmbientDots";
import { BgStripe } from "@/components/shared/BgStripe";
import { Nav } from "@/components/designerama/Nav";
import { DesignIntelligenceHero } from "@/components/designerama/DesignIntelligenceHero";
import { DesignIntelligenceSections } from "@/components/designerama/DesignIntelligenceSections";
import { DesignIntelligenceCta } from "@/components/designerama/DesignIntelligenceCta";
import { Footer } from "@/components/designerama/Footer";
import { meta } from "@/lib/content/design-intelligence";
import { OG_DEFAULTS } from "@/lib/metadata";

export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  alternates: { canonical: "/design-intelligence" },
  openGraph: { ...OG_DEFAULTS, title: meta.title, description: meta.description, url: "/design-intelligence" },
};

// FAQ schema drawn verbatim in substance from this page's own content
// (lib/content/design-intelligence.ts) — no invented facts, no usage/star
// counts (both are real but too small to cite honestly, see that file).
const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What is Design Intelligence?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Design Intelligence is the six-stage system Designerama runs on every engagement: Strategy, Reference, Generate, Generate (Motion), Audit and Verify. It is free, MIT licensed, and contains five original skills plus an orchestrator, with no vendored third-party code.",
      },
    },
    {
      "@type": "Question",
      name: "Is Design Intelligence actually used, or is this a marketing version?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "This site was built by routing every page through the same six stages: a strategy pass on the copy before it shipped, reference-grounded generation, and a verify gate before anything was called done. It is the real system, not a simplified teaching example.",
      },
    },
    {
      "@type": "Question",
      name: "How much does Design Intelligence cost?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The skill pack itself is free and MIT licensed, available on GitHub and listed on the Agensi skill marketplace. Designerama separately sells applying that same judgment continuously to a real product, through a Systems Diagnosis or Fractional Product Direction engagement.",
      },
    },
  ],
};

export default function DesignIntelligencePage() {
  return (
    <ThemeProvider brand="designerama">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <BgStripe />
      <AmbientDots />
      <div className="relative z-[1]">
        <Nav />
        <main>
        <DesignIntelligenceHero />
        <DesignIntelligenceSections />
        <DesignIntelligenceCta />
        </main>
        <Footer />
      </div>
    </ThemeProvider>
  );
}
