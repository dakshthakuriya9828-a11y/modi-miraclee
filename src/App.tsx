import { useCallback, useEffect, useState } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import Intro from '@/components/Intro';
import ScrollToTop from '@/components/ScrollToTop';
import HomePage from '@/pages/HomePage';
import AboutPage from '@/pages/AboutPage';
import OurStoryPage from '@/pages/OurStoryPage';
import WeddingVenuesPage from '@/pages/WeddingVenuesPage';
import VenueBallroomPage from '@/pages/VenueBallroomPage';
import VenueGardenPage from '@/pages/VenueGardenPage';
import DestinationPage from '@/pages/DestinationPage';
import ExperiencesPage from '@/pages/ExperiencesPage';
import GalleryPage from '@/pages/GalleryPage';
import DecorAmbiencePage from '@/pages/DecorAmbiencePage';
import WeddingsPage from '@/pages/WeddingsPage';
import CorporatePage from '@/pages/CorporatePage';
import SocialPage from '@/pages/SocialPage';
import VenueCapacityPage from '@/pages/VenueCapacityPage';
import AmenitiesPage from '@/pages/AmenitiesPage';
import PackagesPage from '@/pages/PackagesPage';
import PricingPage from '@/pages/PricingPage';
import FaqPage from '@/pages/FaqPage';
import EnquiryPage from '@/pages/EnquiryPage';
import ContactPage from '@/pages/ContactPage';
import NotFoundPage from '@/pages/NotFoundPage';

function ScrollToTopOnNavigate() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);
  return null;
}

const INTRO_STORAGE_KEY = 'mmr-intro-seen';

/** Session storage is optional: blocked storage must never blank the page. */
function hasSeenIntro(): boolean {
  try {
    return window.sessionStorage.getItem(INTRO_STORAGE_KEY) === '1';
  } catch {
    return false;
  }
}

function rememberIntroSeen(seen: boolean) {
  try {
    if (seen) window.sessionStorage.setItem(INTRO_STORAGE_KEY, '1');
    else window.sessionStorage.removeItem(INTRO_STORAGE_KEY);
  } catch {
    // Ignored on purpose — the intro still dismisses for this page view.
  }
}

export default function App() {
  const location = useLocation();

  // Automatic playback is limited to the homepage so deep links such as
  // /gallery and /enquiry render their content immediately. The footer replay
  // still works from any route.
  const [introOpen, setIntroOpen] = useState(
    () => window.location.pathname === '/' && !hasSeenIntro(),
  );

  useEffect(() => {
    if (location.pathname !== '/') setIntroOpen(false);
  }, [location.pathname]);

  const handleIntroDone = useCallback(() => {
    rememberIntroSeen(true);
    setIntroOpen(false);
  }, []);

  const replayIntro = useCallback(() => {
    rememberIntroSeen(false);
    setIntroOpen(true);
  }, []);

  return (
    <>
      <Intro open={introOpen} onDone={handleIntroDone} />
      <ScrollToTopOnNavigate />
      <Header />
      <Routes>
        {/* All 20 Core Pages */}
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/our-story" element={<OurStoryPage />} />
        <Route path="/wedding-venues" element={<WeddingVenuesPage />} />
        <Route path="/venues/banquet-hall" element={<VenueBallroomPage />} />
        <Route path="/venues/wedding-garden" element={<VenueGardenPage />} />
        <Route path="/destination-weddings" element={<DestinationPage />} />
        <Route path="/experiences" element={<ExperiencesPage />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/decor-ambience" element={<DecorAmbiencePage />} />
        <Route path="/weddings" element={<WeddingsPage />} />
        <Route path="/corporate-events" element={<CorporatePage />} />
        <Route path="/private-celebrations" element={<SocialPage />} />
        <Route path="/venue-capacity" element={<VenueCapacityPage />} />
        <Route path="/amenities" element={<AmenitiesPage />} />
        <Route path="/wedding-packages" element={<PackagesPage />} />
        <Route path="/pricing" element={<PricingPage />} />
        <Route path="/faq" element={<FaqPage />} />
        <Route path="/enquiry" element={<EnquiryPage />} />
        <Route path="/contact" element={<ContactPage />} />

        {/* Backward-compatible route aliases so legacy links never 404 */}
        <Route path="/venues/magic-ballroom" element={<Navigate to="/venues/banquet-hall" replace />} />
        <Route path="/venues/mirage-east-lawn" element={<Navigate to="/venues/wedding-garden" replace />} />
        <Route path="/venues/moonlight-west-lawn" element={<Navigate to="/venues/wedding-garden" replace />} />
        <Route path="/venues/miracle-falls" element={<Navigate to="/experiences" replace />} />
        <Route path="/social-celebrations" element={<Navigate to="/private-celebrations" replace />} />
        <Route path="/architecture" element={<Navigate to="/about" replace />} />
        <Route path="/awards" element={<Navigate to="/our-story" replace />} />
        <Route path="/rooms" element={<Navigate to="/amenities" replace />} />
        <Route path="/dining" element={<Navigate to="/weddings" replace />} />
        <Route path="/catering" element={<Navigate to="/wedding-packages" replace />} />
        <Route path="/films" element={<Navigate to="/gallery" replace />} />

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      <Footer onReplayIntro={replayIntro} />
      <WhatsAppButton />
      <ScrollToTop />
    </>
  );
}
