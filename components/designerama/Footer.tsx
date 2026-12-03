import Link from "next/link";
import { Logo } from "@/components/shared/Logo";
import { footer } from "@/lib/content/designerama";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto max-w-container px-6 py-10 sm:px-8">
        <div className="flex flex-wrap items-start justify-between gap-6">
          <Logo height={14} />
          <div className="flex flex-wrap gap-8">
            {footer.links.map((l) => {
              const external = l.href.startsWith("http");
              const linkClasses = "font-sans text-[11px] uppercase tracking-[0.06em] text-ink-dim transition-colors hover:text-accent-text";
              return external ? (
                <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" className={linkClasses}>
                  {l.label}
                </a>
              ) : (
                <Link key={l.label} href={l.href} className={linkClasses}>
                  {l.label}
                </Link>
              );
            })}
          </div>
        </div>
        <div className="mt-8 flex flex-wrap justify-between gap-2 font-sans text-[10.5px] tracking-[0.03em] text-ink-dim">
          <span>
            © {new Date().getFullYear()} {footer.copyright}
          </span>
          {footer.bottom.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </div>
      </div>
    </footer>
  );
}
