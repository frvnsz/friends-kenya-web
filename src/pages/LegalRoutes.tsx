import { Link, Navigate } from 'react-router-dom';
import { LegalPage } from '../components/LegalPage';
import { Icon } from '../components/Icon';
import {
  communityGuidelines,
  cookieNotice,
  deleteAccountDoc,
  privacyPolicy,
  refundPolicy,
  safetyGuide,
  termsOfService,
} from '../data/legal';

export function PrivacyPage() {
  return (
    <LegalPage
      doc={privacyPolicy}
      mailtoSubject="Privacy question — FRIENDS Kenya"
      callout={
        <>
          <strong>Privacy at a glance:</strong> we use your location only to show approximate distance, never your
          exact coordinates. You can request a copy of your data or ask for your account and data to be deleted at
          any time.
        </>
      }
    />
  );
}

export function TermsPage() {
  return (
    <LegalPage
      doc={termsOfService}
      mailtoSubject="Terms question — FRIENDS Kenya"
      callout={
        <>
          <strong>The short version:</strong> FRIENDS Kenya is for adults 18 and over, friendship first, and
          respectful behaviour is non-negotiable. You must be 18+ to create an account.
        </>
      }
    />
  );
}

export function CookiesPage() {
  return (
    <LegalPage
      doc={cookieNotice}
      mailtoSubject="Cookie notice question — FRIENDS Kenya"
      callout={
        <>
          <strong>No cookies on our marketing website:</strong> friendskenya.com is a simple information site with
          no sign-in and no tracking cookies. Ads shown to free users in the app are delivered through Google AdMob
          as described in our Privacy Policy.
        </>
      }
    />
  );
}

export function RefundsPage() {
  return (
    <LegalPage
      doc={refundPolicy}
      mailtoSubject="Refund request — FRIENDS Kenya"
      callout={
        <>
          <strong>Need a hand with a payment?</strong> Email us with the M-Pesa or Airtel Money transaction code, or
          the Google Play order number, and we will look into it. Google Play purchases are cancelled through the
          Play Store.
        </>
      }
    />
  );
}

export function CommunityGuidelinesPage() {
  return (
    <LegalPage
      doc={communityGuidelines}
      mailtoSubject="Community question — FRIENDS Kenya"
      callout={
        <>
          <strong>Friendship first means respect first.</strong> No harassment, no hate, no unsolicited contact, no
          minors. Report anything that breaks these rules — in an emergency always call 999 or 112 first.
        </>
      }
    />
  );
}

export function SafetyPage() {
  return (
    <LegalPage
      doc={safetyGuide}
      mailtoSubject="Safety question — FRIENDS Kenya"
      callout={
        <>
          <strong>If you are in immediate danger, call 999 or 112.</strong> For gender-based violence support call
          1195 (GVRC Kenya), and for child protection concerns call Childline Kenya on 116. Our safety team can be
          reached at support@friendskenya.com.
        </>
      }
    />
  );
}

export function DeleteAccountPage() {
  return (
    <LegalPage
      doc={deleteAccountDoc}
      mailtoSubject="Delete my account — FRIENDS Kenya"
      callout={
        <>
          <strong>Before you go:</strong> cancel any Google Play subscription in the Play Store first — deleting
          your account does not cancel Play Store billing. M-Pesa and Airtel Money payments through Paystack are
          one-time and do not auto-renew.
        </>
      }
    />
  );
}

export function AccountDeletionRedirect() {
  return <Navigate to="/delete-account" replace />;
}

export function NotFoundPage() {
  return (
    <section className="not-found">
      <div className="not-found__glow" aria-hidden="true" />
      <div className="container not-found__inner">
        <span className="eyebrow">
          <span className="eyebrow__dot" />
          Page not found
        </span>
        <h1>This page wandered off.</h1>
        <p>The link may be old or mistyped, but your people are still right this way.</p>
        <div className="not-found__actions">
          <Link to="/" className="btn btn--primary btn--lg">
            <Icon name="arrow-right" size={18} />
            Back to home
          </Link>
          <Link to="/support" className="btn btn--outline btn--lg">
            Visit support
          </Link>
        </div>
      </div>
    </section>
  );
}
