import { contactMailto, primaryContact } from "../../data/contact";
import { navItems } from "../../data/projects";
import { handleSectionClick } from "../../utils/scrollToSection";
import { brandLine } from "../../data/awyContent";

export default function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="mx-auto max-w-6xl pb-8">
      <div className="glass-panel flex flex-col gap-5 rounded-[1.5rem] px-5 py-5 sm:px-6 md:flex-row md:items-center md:justify-between">
        <div>
          <div className="text-sm font-medium text-white/80">Awy</div>
          <p className="mt-2 text-sm text-white/80">{brandLine}</p>
          <div className="mt-1 text-sm text-white/70">
            By LJB Media Group · © {year}
          </div>
          <a
            href={contactMailto(primaryContact)}
            aria-label={primaryContact.ariaLabel}
            className="mt-2 inline-block text-sm text-white/70 transition hover:text-white"
          >
            {primaryContact.email}
          </a>
        </div>

        <nav
          className="flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-white/70"
          aria-label="Footer"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={handleSectionClick(item.href.replace("#", ""))}
              className="transition hover:text-white"
            >
              {item.label}
            </a>
          ))}
          <a href="/privacy/" className="transition hover:text-white">
            Privacy
          </a>
          <a href="/terms/" className="transition hover:text-white">
            Terms
          </a>
        </nav>
      </div>
    </footer>
  );
}
