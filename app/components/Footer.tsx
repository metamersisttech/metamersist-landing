import Link from "next/link";
import { Logo } from "./Logo";
import { company, contact, footer, socialLinks } from "../site";

/**
 * Site footer — WEBSITE_BLUEPRINT_V1.md §15.2 and §18.6.
 *
 * Removed from the previous footer, deliberately and permanently:
 *  - "Ready to deploy AI at scale?" — enterprise-sales framing with no
 *    enterprise offering behind it.
 *  - "Join farmers and enterprises already running on MetaMersist's AI
 *    infrastructure." — unsupported; MetaMersist operates no AI
 *    infrastructure and no enterprise customer is verifiable.
 *  - "Get Started" and "Book a Demo" — neither a signup nor a booking flow
 *    exists.
 *  - "Made with purpose by..." and the duplicated copyright line.
 *  - LinkedIn and X icons — the URLs are unverified. See `socialLinks` in
 *    app/site.ts for the reasoning; a dead social link is a credibility leak.
 */
export function Footer() {
  return (
    <footer className="border-t border-rule bg-canvas">
      <div className="mx-auto w-full max-w-wide px-6 py-14 sm:px-8 lg:py-20">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-4 lg:gap-8">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Logo />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-ink-muted text-pretty">
              {footer.tagline}
            </p>

            {/* Rendered only once the client confirms real accounts exist. */}
            {socialLinks.length > 0 ? (
              <ul className="mt-6 flex gap-4">
                {socialLinks.map((social) => (
                  <li key={social.href}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-ink-muted transition-colors hover:text-ink"
                    >
                      {social.label}
                    </a>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>

          {/* Link columns */}
          {footer.columns.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <h2 className="font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-ink-faint">
                {column.title}
              </h2>
              <ul className="mt-4 space-y-2.5">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-ink-secondary transition-colors duration-200 hover:text-ink"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          {/* Contact */}
          <div className="col-span-2 md:col-span-1">
            <h2 className="font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-ink-faint">
              Contact
            </h2>
            <ul className="mt-4 space-y-2.5">
              <li>
                <a
                  href={`mailto:${contact.email}`}
                  className="text-sm text-ink-secondary transition-colors duration-200 hover:text-ink"
                >
                  {contact.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${contact.phone.replace(/\s+/g, "")}`}
                  className="text-sm text-ink-secondary transition-colors duration-200 hover:text-ink"
                >
                  {contact.phone}
                </a>
              </li>
              <li className="pt-1">
                <a
                  href={`mailto:${contact.safetyEmail}`}
                  className="text-sm text-ink-muted transition-colors duration-200 hover:text-ink"
                >
                  {contact.safetyEmail}
                  <span className="block text-xs text-ink-faint">
                    Child-safety reports
                  </span>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* One copyright line only. */}
      <div className="border-t border-rule">
        <div className="mx-auto w-full max-w-wide px-6 py-6 sm:px-8">
          <p className="text-xs text-ink-faint">
            &copy; {new Date().getFullYear()} {company.legalName}
          </p>
        </div>
      </div>
    </footer>
  );
}
