import { Link } from 'react-router-dom';
import { Icon } from '../components/Icon';
import { Reveal } from '../components/Reveal';
import { useDocumentTitle } from '../lib/useDocumentTitle';

const supportTopics = [
  {
    icon: 'users' as const,
    title: 'Account & sign-in',
    text: 'Trouble signing in with Google or email, verifying your profile, or updating your details.',
  },
  {
    icon: 'crown' as const,
    title: 'Premium & billing',
    text: 'Google Play subscriptions, M-Pesa and Airtel Money payments, upgrades, refunds and cancellations.',
  },
  {
    icon: 'shield' as const,
    title: 'Safety & reporting',
    text: 'Report a profile or message, block someone, or ask us to review something you saw in the app.',
  },
  {
    icon: 'trash' as const,
    title: 'Account deletion',
    text: 'Delete your account in the app or by email, and understand exactly what is removed and when.',
  },
];

const helpFaqs: { q: string; a: React.ReactNode }[] = [
  {
    q: 'How quickly does support reply?',
    a: 'We aim to reply to all support emails within 24–48 hours on business days. Include the email address linked to your account and any relevant screenshots, so we can help faster. Never send your password or one-time codes.',
  },
  {
    q: 'I paid with M-Pesa or Airtel Money and did not get my purchase.',
    a: (
      <>
        First check your M-Pesa or Airtel Money messages for a confirmation. If the money left your account but the
        feature did not unlock, email us with the transaction code and the approximate time of payment. See also our{' '}
        <Link to="/refunds" className="inline-link">Refund Policy</Link>.
      </>
    ),
  },
  {
    q: 'How do I cancel my Google Play subscription?',
    a: 'Open the Google Play Store app on Android, tap your profile picture, then Payments & subscriptions → Subscriptions, choose FRIENDS and follow the prompts to cancel. Cancelling in the Play Store stops future renewals; you keep Premium until the end of the period you already paid for.',
  },
  {
    q: 'How do I report or block someone?',
    a: 'Open their profile or chat in the app, tap the menu and choose Report or Block. Blocking immediately removes their access to you. Reports go to our moderation team and are reviewed with the aim of acting within 24 hours.',
  },
  {
    q: 'How do I delete my account?',
    a: (
      <>
        In the app go to Profile → Settings → Delete Account and type DELETE to confirm. If you cannot access the
        app, use the instructions on our{' '}
        <Link to="/delete-account" className="inline-link">Delete Account</Link> page or email us from your
        registered address.
      </>
    ),
  },
  {
    q: 'Is there someone I can call in an emergency?',
    a: 'If you or someone else is in immediate danger, call the emergency services in Kenya on 999 or 112 straight away. You can also reach the national GBV helpline on 1195 and Childline Kenya on 116.',
  },
];

export function SupportPage() {
  useDocumentTitle(
    'Support Centre — FRIENDS Kenya',
    'Get help with your FRIENDS Kenya account, payments, safety, reporting and account deletion. Email support@friendskenya.com.'
  );

  return (
    <div className="support-page">
      <section className="support-hero">
        <div className="support-hero__glow" aria-hidden="true" />
        <div className="container support-hero__inner">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span>Support</span>
          </nav>
          <span className="eyebrow eyebrow--light">
            <span className="eyebrow__dot" />
            Support Centre
          </span>
          <h1>How can we help?</h1>
          <p>
            Straight answers for the things people ask us most. If you still need a hand, a real person is one
            email away.
          </p>
          <div className="support-hero__actions">
            <a href="mailto:support@friendskenya.com" className="btn btn--accent btn--lg">
              <Icon name="mail" size={18} />
              Email support
            </a>
            <Link to="/delete-account" className="btn btn--ghost-light btn--lg">
              Delete your account
            </Link>
          </div>
        </div>
      </section>

      <section className="section support-body">
        <div className="container">
          <div className="support-topics">
            {supportTopics.map((topic, index) => (
              <Reveal key={topic.title} className="support-topic" delay={index * 70}>
                <span className="support-topic__icon">
                  <Icon name={topic.icon} size={22} />
                </span>
                <h2>{topic.title}</h2>
                <p>{topic.text}</p>
              </Reveal>
            ))}
          </div>

          <div className="support-grid">
            <div className="support-faq">
              <span className="eyebrow">
                <span className="eyebrow__dot" />
                Common questions
              </span>
              <h2>Help, without the runaround.</h2>
              <div className="faq-list">
                {helpFaqs.map((faq) => (
                  <details key={faq.q} className="faq-item">
                    <summary>
                      <span>{faq.q}</span>
                      <span className="faq-item__icon">
                        <Icon name="chevron-down" size={18} />
                      </span>
                    </summary>
                    <div className="faq-item__body">{faq.a}</div>
                  </details>
                ))}
              </div>
            </div>

            <aside className="support-aside">
              <div className="support-contact-card">
                <span className="support-contact-card__icon">
                  <Icon name="mail" size={24} />
                </span>
                <h2>Contact us</h2>
                <p>
                  Email our team from the address linked to your FRIENDS account and we will get back to you as soon
                  as we can.
                </p>
                <a href="mailto:support@friendskenya.com" className="support-contact-card__email">
                  support@friendskenya.com
                </a>
                <span className="support-contact-card__meta">
                  <Icon name="clock" size={15} />
                  Typically replies within 24–48 hours
                </span>
              </div>

              <div className="support-emergency-card">
                <span className="support-emergency-card__icon">
                  <Icon name="phone" size={20} />
                </span>
                <h3>In an emergency</h3>
                <p>If you or someone else is in immediate danger, contact Kenyan emergency services first.</p>
                <ul>
                  <li>
                    <strong>999</strong> or <strong>112</strong> — Emergency services
                  </li>
                  <li>
                    <strong>1195</strong> — National GBV helpline
                  </li>
                  <li>
                    <strong>116</strong> — Childline Kenya
                  </li>
                </ul>
              </div>

              <div className="support-links-card">
                <h3>Helpful links</h3>
                <ul>
                  <li>
                    <Link to="/safety">
                      Safety Tips <Icon name="arrow-up-right" size={15} />
                    </Link>
                  </li>
                  <li>
                    <Link to="/community-guidelines">
                      Community Guidelines <Icon name="arrow-up-right" size={15} />
                    </Link>
                  </li>
                  <li>
                    <Link to="/refunds">
                      Refund Policy <Icon name="arrow-up-right" size={15} />
                    </Link>
                  </li>
                  <li>
                    <Link to="/privacy">
                      Privacy Policy <Icon name="arrow-up-right" size={15} />
                    </Link>
                  </li>
                  <li>
                    <Link to="/terms">
                      Terms of Service <Icon name="arrow-up-right" size={15} />
                    </Link>
                  </li>
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
