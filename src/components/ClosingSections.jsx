import { PiDiscordLogo, PiEnvelopeSimple, PiXLogo } from "react-icons/pi";
import { discordProfileUrl, contactEmail, xProfileUrl, ytJobsProfileUrl } from "../contact.js";

export function ClosingSections({ copy }) {
  const year = new Date().getFullYear();

  return (
    <section className="closing" aria-label={copy.accessibility.aboutContact}>
      <div id="about" className="closing-copy">
        <h2 className="about-heading">{copy.about.eyebrow}</h2>
        {copy.about.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      </div>

      <div id="contact" className="contact-panel" aria-label={copy.nav.contact}>
        <div className="contact-links">
          <a href={discordProfileUrl} target="_blank" rel="noopener noreferrer" aria-label="Discord" title="Discord"><PiDiscordLogo aria-hidden="true" /></a>
          <a href={`mailto:${contactEmail}`} aria-label={`Email: ${contactEmail}`} title={contactEmail}><PiEnvelopeSimple aria-hidden="true" /></a>
          <a href={xProfileUrl} target="_blank" rel="noopener noreferrer" aria-label="X — ViannaFX" title="X — ViannaFX"><PiXLogo aria-hidden="true" /></a>
          <a className="contact-links__ytjobs" href={ytJobsProfileUrl} target="_blank" rel="noopener noreferrer" aria-label="YTJobs — ViannaFX" title="YTJobs — ViannaFX">
            <svg viewBox="0 0 32 32" width="1em" height="1em" fill="none" aria-hidden="true" focusable="false">
              <path d="M9.5 10V9a3.5 3.5 0 0 1 3.5-3.5h6A3.5 3.5 0 0 1 22.5 9v1" stroke="currentColor" strokeWidth="1.5" />
              <path fill="currentColor" fillRule="evenodd" d="M8 9.5a4 4 0 0 0-4 4v10a4 4 0 0 0 4 4h16a4 4 0 0 0 4-4v-10a4 4 0 0 0-4-4H8Zm6.2 4.5c-.7-.4-1.5.1-1.5.9v7.2c0 .8.8 1.3 1.5.9l6.3-3.6a1 1 0 0 0 0-1.8L14.2 14Z" clipRule="evenodd" />
            </svg>
          </a>
        </div>
      </div>

      <div className="portrait-panel">
        <img src="/media/andreas-portrait.png" alt={copy.accessibility.portraitAlt} loading="lazy" decoding="async" />
      </div>

      <footer>
        <span>© {year} {copy.footer.copyright}</span>
        <span>{copy.footer.rights}</span>
      </footer>
    </section>
  );
}
