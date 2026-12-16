import { Link } from 'react-router-dom';
import { Logo } from './Logo';
import { Icon } from './Icon';
import { StoreButtons, useStoreLinks } from './StoreLinks';
import { primaryStoreLink } from '../lib/storeLinks';

const productLinks = [
  { label: 'How it works', to: '/#how-it-works' },
  { label: 'Features', to: '/#features' },
  { label: 'Friends Premium', to: '/#premium' },
];

const communityLinks = [
  { label: 'Community Guidelines', to: '/community-guidelines' },
  { label: 'Safety Tips', to: '/safety' },
  { label: 'Support Centre', to: '/support' },
  { label: 'Delete your account', to: '/delete-account' },
];

const legalLinks = [
  { label: 'Privacy Policy', to: '/privacy' },
  { label: 'Terms of Service', to: '/terms' },
  { label: 'Cookie Notice', to: '/cookies' },
  { label: 'Refund Policy', to: '/refunds' },
];

export function Footer() {
  const primaryStore = primaryStoreLink(useStoreLinks());

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-cta">
          <div>
            <span className="eyebrow eyebrow--light">
              <span className="eyebrow__dot" />
              Your people are closer than you think
            </span>
            <h2 className="footer-cta__title">
              Real friends.
              <br />
              Close to you.
            </h2>
          </div>
          <div className="footer-cta__side">
            <p>
              Join a community built for genuine connection in Kenya. Free to join, always
              friendship first.
            </p>
            <StoreButtons tone="dark" size="md" className="footer-cta__actions" />
          </div>
        </div>

        <div className="footer-grid">
          <div className="footer-brand">
            <Logo tone="light" />
            <p>
              FRIENDS Kenya helps you meet people nearby who are looking for the same things.
              Friendship first, always.
            </p>
            <a href="mailto:support@friendskenya.com" className="footer-mail">
              <Icon name="mail" size={17} />
              support@friendskenya.com
            </a>
            <div className="footer-pill-row">
              <span className="footer-pill">18+ only</span>
              <span className="footer-pill">Made in Kenya</span>
              <span className="footer-pill">Free to join</span>
            </div>
          </div>

          <div className="footer-col">
            <h3>Product</h3>
            <ul>
              {productLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to}>{link.label}</Link>
                </li>
              ))}
              {primaryStore && (
                <li>
                  <a href={primaryStore.url} target="_blank" rel="noopener noreferrer">
                    Get the app
                  </a>
                </li>
              )}
            </ul>
          </div>

          <div className="footer-col">
            <h3>Community</h3>
            <ul>
              {communityLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h3>Legal</h3>
            <ul>
              {legalLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} FRIENDS Kenya. All rights reserved.</p>
          <p>
            Built with care in Kenya · <a href="mailto:support@friendskenya.com">Talk to us</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
