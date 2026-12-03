import type { Metadata } from "next";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import { AmbientDots } from "@/components/shared/AmbientDots";
import { BgStripe } from "@/components/shared/BgStripe";
import { Nav } from "@/components/designerama/Nav";
import { Hero } from "@/components/designerama/Hero";
import { Ticker } from "@/components/designerama/Ticker";
import { CheckpointStrip } from "@/components/designerama/CheckpointStrip";
import { Process } from "@/components/designerama/Process";
import { WhyItMatters } from "@/components/designerama/WhyItMatters";
import { WorkList } from "@/components/designerama/WorkList";
import { About } from "@/components/designerama/About";
import { ServicesFaq } from "@/components/designerama/ServicesFaq";
import { Cta } from "@/components/designerama/Cta";
import { Footer } from "@/components/designerama/Footer";
import { meta } from "@/lib/content/designerama";
import { faq } from "@/lib/content/services";
import { tiers } from "@/lib/content/services";
import { OG_DEFAULTS } from "@/lib/metadata";

export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  alternates: { canonical: "/" },
  openGraph: { ...OG_DEFAULTS, title: meta.title, description: meta.description, url: "/" },
};

// Drawn verbatim from lib/content/services.ts, the same facts already
// published on /services, so an AI agent reading just the homepage still
// gets a direct, structured answer instead of having to infer it from
// marketing prose. No new facts, no prices invented.
const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.items.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
};

const diagnosisTier = tiers[0];
const serviceLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: diagnosisTier.title,
  serviceType: "Product and UX diagnosis audit",
  provider: { "@type": "Organization", name: "Designerama", url: "https://designerama.co.za" },
  description: diagnosisTier.whatYouGet.join(" "),
  offers: {
    "@type": "Offer",
    priceCurrency: "ZAR",
    price: "40000",
    description: diagnosisTier.pricingHint,
  },
};

export default function HomePage() {
  return (
    <ThemeProvider brand="designerama">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceLd) }} />
      <BgStripe />
      <AmbientDots />
      <div className="relative z-[1]">
        <Nav />
        <main>
        <Hero />
        <Ticker />
        <CheckpointStrip />
        <Process />
        <WhyItMatters />
        <WorkList />
        <About />
        <ServicesFaq />
        <Cta />
        </main>
        <Footer />
      </div>
    </ThemeProvider>
  );
}
