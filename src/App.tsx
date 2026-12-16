import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { ScrollManager } from './components/ScrollManager';
import { StoreLinksProvider } from './components/StoreLinks';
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

export default function App() {
  return (
    <BrowserRouter>
      <StoreLinksProvider>
        <ScrollManager />
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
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
      </StoreLinksProvider>
    </BrowserRouter>
  );
}
