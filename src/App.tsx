import React, { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import { AuthProvider } from './context/AuthContext';
import { CatalogProvider } from './context/CatalogContext';
import { BackgroundCanvas } from './components/layout/BackgroundCanvas';
import { Footer } from './components/layout/Footer';
import { LogoIntroOverlay } from './components/layout/LogoIntroOverlay';
import { Navbar } from './components/layout/Navbar';
import { SmoothScroll } from './components/layout/SmoothScroll';
import { ErrorBoundary } from './components/ui/ErrorBoundary';
import { AboutPage } from './pages/AboutPage';
import { AdminDashboardPage } from './pages/AdminDashboardPage';
import { ContactPage } from './pages/ContactPage';
import { FaqPage } from './pages/FaqPage';
import { HomePage } from './pages/HomePage';
import { NotFoundPage } from './pages/NotFoundPage';
import { PlatformDetailPage } from './pages/PlatformDetailPage';
import { PlatformsPage } from './pages/PlatformsPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { SupportRequestPage } from './pages/SupportRequestPage';
import { TermsPage } from './pages/TermsPage';

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);
  return null;
}

export default function App() {
  return (
    <ErrorBoundary>
      <MotionConfig reducedMotion="user">
        <AuthProvider>
          <CatalogProvider>
            <BrowserRouter>
              <SmoothScroll />
              <ScrollToTop />
              <LogoIntroOverlay />
              <div className="relative min-h-screen flex flex-col overflow-x-clip bg-[#050505] text-white">
                <BackgroundCanvas />
                <Navbar />
                <main className="relative z-10 flex-1">
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/about" element={<AboutPage />} />
                  <Route path="/platforms" element={<PlatformsPage />} />
                  <Route path="/platforms/:platformId" element={<PlatformDetailPage />} />
                  <Route path="/support" element={<SupportRequestPage />} />
                  <Route path="/faq" element={<FaqPage />} />
                  <Route path="/contact" element={<ContactPage />} />
                  <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
                  <Route path="/terms" element={<TermsPage />} />
                  <Route path="/admin" element={<AdminDashboardPage />} />
                  <Route path="*" element={<NotFoundPage />} />
                </Routes>
              </main>
              <Footer />
            </div>
          </BrowserRouter>
          </CatalogProvider>
        </AuthProvider>
      </MotionConfig>
    </ErrorBoundary>
  );
}
