import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import type { LegalDoc } from '../data/legal';
import { useDocumentTitle } from '../lib/useDocumentTitle';
import { Icon } from './Icon';
import { Reveal } from './Reveal';

interface LegalPageProps {
  doc: LegalDoc;
  mailtoSubject?: string;
  callout?: ReactNode;
}

export function LegalPage({ doc, mailtoSubject, callout }: LegalPageProps) {
  useDocumentTitle(
    `${doc.title} — FRIENDS Kenya`,
    `${doc.title} for FRIENDS Kenya. Last updated ${doc.updated}.`
  );

  const mailto = `mailto:support@friendskenya.com${
    mailtoSubject ? `?subject=${encodeURIComponent(mailtoSubject)}` : ''
  }`;

  return (
    <div className="legal-page">
      <section className="legal-hero">
        <div className="legal-hero__glow legal-hero__glow--one" aria-hidden="true" />
        <div className="legal-hero__glow legal-hero__glow--two" aria-hidden="true" />
        <div className="container legal-hero__inner">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span>{doc.label}</span>
          </nav>
          <span className="eyebrow eyebrow--light">
            <span className="eyebrow__dot" />
            Trust &amp; transparency
          </span>
          <h1>{doc.title}</h1>
          <p className="legal-hero__intro">{doc.intro}</p>
          <div className="legal-hero__meta">
            <span>
              <Icon name="clock" size={15} />
              Last updated: {doc.updated}
            </span>
            <span>
              <Icon name="shield" size={15} />
              FRIENDS Kenya
            </span>
          </div>
        </div>
      </section>

      <section className="section legal-body">
        <div className="container legal-layout">
          <aside className="legal-toc" aria-label="On this page">
            <div className="legal-toc__inner">
              <span className="legal-toc__label">On this page</span>
              <nav>
                {doc.sections.map((section) => (
                  <a key={section.id} href={`#${section.id}`}>
                    {section.title}
                  </a>
                ))}
              </nav>
              <div className="legal-toc__help">
                <span>Still have questions?</span>
                <a href={mailto}>
                  <Icon name="mail" size={15} />
                  support@friendskenya.com
                </a>
              </div>
            </div>
          </aside>

          <div className="legal-content">
            {callout && <Reveal className="legal-callout">{callout}</Reveal>}
            {doc.sections.map((section) => (
              <Reveal key={section.id} as="section" className="legal-section">
                <h2 id={section.id}>{section.title}</h2>
                {section.paragraphs?.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                {section.bullets && (
                  <ul className="legal-list">
                    {section.bullets.map((bullet) => (
                      <li key={bullet}>
                        <span className="legal-list__check">
                          <Icon name="check" size={13} />
                        </span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {section.after?.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </Reveal>
            ))}

            <Reveal className="legal-contact-card">
              <div>
                <span className="eyebrow">
                  <span className="eyebrow__dot" />
                  We&apos;re here to help
                </span>
                <h2>Questions about this page?</h2>
                <p>
                  Email our team and we&apos;ll get back to you. Never send your password or
                  one-time verification codes by email.
                </p>
              </div>
              <div className="legal-contact-card__actions">
                <a href={mailto} className="btn btn--primary">
                  <Icon name="mail" size={17} />
                  Email support
                </a>
                <Link to="/support" className="btn btn--outline">
                  Visit Support Centre
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
