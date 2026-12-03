// Canonical facts for the Design Intelligence skill pack, verified against the
// real repo (github.com/Verifux/Design-Intelligence-Skill) and its Agensi
// listing (agensi.io/skills/design-intelligence) on 2026-12-01, re-verified
// 2026-12-03 after the repo shipped v1.7.0 (audit-snapshot + jury) the day
// after this page first went live. No usage, star, or download count is
// stated anywhere on this page: both are real but too small to cite honestly
// (1 GitHub star, 1 recorded use on Agensi at time of writing), and a brittle
// small number would undercut the pitch rather than support it. Re-verify
// before ever adding one, and re-check the skill roster periodically, the
// repo moves faster than this page did once already.
export const meta = {
  title: "Design Intelligence, the open-source system behind this site.",
  description:
    "Design Intelligence is the free, MIT-licensed, six-stage system Designerama runs on every engagement. No vendored code, no teaching version, the actual sequence that built this site.",
};

export const hero = {
  eyebrow: "Design Intelligence · Open source, MIT",
  headline: "Six stages, five skills and an orchestrator, no vendored code.",
  lede: "This is the actual sequence Designerama runs on every engagement, not a teaching example. Free, MIT licensed, and already passed Agensi's independent security scan. Clone the repo or drop in one file.",
  actions: [
    { label: "Install it free", href: "https://github.com/Verifux/Design-Intelligence-Skill", variant: "solid" as const },
    { label: "Get it applied to your product", href: "/services", variant: "ghost" as const },
  ],
};

export const sections = [
  {
    id: "problem",
    eyebrow: "01 / The problem",
    heading: "Most AI design tooling is a pile of skills with no opinion.",
    body: "A folder of prompts for copy, for layout, for review, each one fine on its own, none of them agreeing on what order the work should happen in. Reference gets skipped, generation starts before strategy, verification happens never. The tools aren't the gap. The sequence is.",
  },
  {
    id: "stages",
    eyebrow: "02 / The stages",
    heading: "An orchestrator, not a pile.",
    body: "Six stages in a fixed order, each one a real gate the next can't skip. Strategy before a line of copy is written. Reference before anything gets built. Generation only once both are in hand. Verification before a build is ever called done.",
    stages: [
      { id: "s0", label: "S0", name: "Strategy", job: "What should the words say, before any get written" },
      { id: "s1", label: "S1", name: "Reference", job: "Extract real type, palette and layout signals before building" },
      { id: "s2", label: "S2", name: "Generate", job: "Build with the constraints already in hand" },
      { id: "s2m", label: "S2M", name: "Generate · Motion", job: "When the deliverable moves, name the job of each motion first" },
      { id: "s3", label: "S3", name: "Audit", job: "Diagnose an existing build with real checks, placeholder copy, missing SEO metadata, measured performance, not just a read" },
      { id: "s4", label: "S4", name: "Verify", job: "A build isn't done because it renders. Gates, renders, and jury score must all pass." },
    ],
  },
  {
    id: "proof",
    eyebrow: "03 / The proof",
    heading: "This site is the demo. There isn't a separate one.",
    body: "Every page here, this one included, was routed through the same six stages: a taste-arbitrage pass on the copy before it shipped, evidence-led-frontend building against measured references rather than guesses, a verify gate that caught real bugs (a missing aria-controls, a font quietly dropped from one brand but not the other) before they reached a visitor, and jury scoring to surface blindspots against professional standards. The decision log is public inside the repo's own documentation discipline, not a claim made for this page.",
  },
  {
    id: "offer",
    eyebrow: "04 / What's free, what isn't",
    heading: "The system is free. The judgment applied to your product isn't.",
    body: "Design Intelligence stays free, always. What Designerama sells is that same judgment pointed continuously at one real product: a Systems Diagnosis to find what's actually broken, or Fractional Product Direction to keep the sequence running after the first fix ships. The tool teaches the method. The engagement applies it to your evidence, not a demo.",
  },
];

export const cta = {
  eyebrow: "Start here",
  heading: "Install it yourself, or have it run on your product.",
  action: { label: "Talk it through", href: "/#cta" },
};
