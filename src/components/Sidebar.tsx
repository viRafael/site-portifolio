import Link from "next/link";
import { site } from "@/content/site";
import type { Dictionary } from "@/content/types";
import { DownloadIcon, GitHubIcon, LinkedInIcon, MailIcon } from "./Icons";

export function Sidebar({ dict }: { dict: Dictionary }) {
  const { sidebar, nav, ui } = dict;
  return (
    <header className="left">
      <div className="left-top">
        <h1 className="name">{site.name}</h1>
        <p className="role">{sidebar.role}</p>
        <p className="tagline">{sidebar.tagline}</p>
        <p className="summary">{sidebar.summary}</p>

        <nav aria-label={ui.navLabel}>
          {nav.map((item, i) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={i === 0 ? "nav-item active" : "nav-item"}
              aria-current={i === 0 ? "true" : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>

      <div className="left-bottom">
        <div className="cta-row">
          <a
            className="cta primary"
            href={sidebar.resume.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            <DownloadIcon />
            {sidebar.resume.label}
            <span className="sr-only"> (PDF, {ui.opensInNewTab})</span>
          </a>
          <a className="cta" href={`mailto:${site.email}`}>
            <MailIcon size={14} />
            {sidebar.emailLabel}
          </a>
        </div>
        <p className="email-line">
          <a href={`mailto:${site.email}`}>{site.email}</a>
        </p>
        <div className="social-row">
          <ul className="socials" aria-label={ui.socialLabel}>
            <li>
              <a
                href={site.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`GitHub (${ui.opensInNewTab})`}
              >
                <GitHubIcon />
              </a>
            </li>
            <li>
              <a
                href={site.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`LinkedIn (${ui.opensInNewTab})`}
              >
                <LinkedInIcon />
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} aria-label={site.email}>
                <MailIcon />
              </a>
            </li>
          </ul>
          <Link
            className="lang-switch"
            href={ui.languageSwitch.href}
            hrefLang={ui.languageSwitch.text.toLowerCase()}
            aria-label={ui.languageSwitch.label}
          >
            {ui.languageSwitch.text}
          </Link>
        </div>
      </div>
    </header>
  );
}
