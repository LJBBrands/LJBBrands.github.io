import { contactMailto, primaryContact } from "../../data/contact";
import { brandLine } from "../../data/awyContent";

export default function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer id="contact" className="site-end">
      <div className="site-width site-end__inner">
        <div>
          <p className="site-end__brand">{brandLine}</p>
          <p>By LJB Media Entertainment · © {year}</p>
        </div>
        <nav aria-label="Footer">
          <a
            href={contactMailto(primaryContact)}
            aria-label={primaryContact.ariaLabel}
          >
            {primaryContact.email}
          </a>
          <a href="/website-privacy/">Privacy Policy</a>
          <a href="/website-terms/">Terms & Conditions</a>
        </nav>
      </div>
    </footer>
  );
}
