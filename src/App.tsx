import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { ScrollManager } from './components/ScrollManager';
import { Home } from './pages/Home';
import {
  AccountDeletionRedirect,
  CommunityGuidelinesPage,
  CookiesPage,
  DeleteAccountPage,
  NotFoundPage,
  PrivacyPage,
  RefundsPage,
  SafetyPage,
  TermsPage,
} from './pages/LegalRoutes';
import { SupportPage } from './pages/SupportPage';
import { AuthCallbackPage, SignInPage, SignUpPage, WelcomePage } from './pages/AuthPages';

export default function App() {
  return (
    <BrowserRouter>
      <ScrollManager />
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/sign-up" element={<SignUpPage />} />
          <Route path="/sign-in" element={<SignInPage />} />
          <Route path="/auth/callback" element={<AuthCallbackPage />} />
          <Route path="/welcome" element={<WelcomePage />} />
          <Route path="/support" element={<SupportPage />} />
          <Route path="/safety" element={<SafetyPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="/cookies" element={<CookiesPage />} />
          <Route path="/refunds" element={<RefundsPage />} />
          <Route path="/community-guidelines" element={<CommunityGuidelinesPage />} />
          <Route path="/delete-account" element={<DeleteAccountPage />} />
          <Route path="/account-deletion" element={<AccountDeletionRedirect />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
