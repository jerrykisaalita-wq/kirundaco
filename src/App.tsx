import React, { useEffect, useRef } from 'react';
import { BrowserRouter as Router, Navigate, useLocation, useRoutes } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import { InitialLoader } from './components/InitialLoader';
import { PageTransition } from './components/PageTransition';
import { useAnimeScroll } from './hooks/useAnimeScroll';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { Home } from './pages/Home';
import { AboutUs } from './pages/AboutUs';
import { Barristers } from './pages/Barristers';
import { BarristerDetail } from './pages/BarristerDetail';
import { Specialties } from './pages/Specialties';
import { PracticeAreaDetail } from './pages/PracticeAreaDetail';
import { International } from './pages/International';
import { Readership } from './pages/Readership';
import { Contact } from './pages/Contact';
import { Insights } from './pages/Insights';
import { InsightDetail } from './pages/InsightDetail';
import { ThoughtLeadership } from './pages/ThoughtLeadership';
import { PrivacyStatement } from './pages/PrivacyStatement';
import { AccessibilityWidget } from './components/AccessibilityWidget';
import { SeoSchemaManager } from './components/SeoSchemaManager';
import { trackPageView } from './lib/sessionTracker';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const MainLayout: React.FC = () => {
  useAnimeScroll();
  const location = useLocation();
  const isTimeLoopPage = location.pathname === '/specialties';
  const prevPathRef = useRef(location.pathname);

  // When pathname changes, flag transition as active so scroll resets
  // are held until onExitComplete behind the architectural curtain
  useEffect(() => {
    if (prevPathRef.current !== location.pathname) {
      (window as any).__pageTransitionActive = true;
      prevPathRef.current = location.pathname;
    }
    const timer = window.setTimeout(() => {
      trackPageView(location.pathname + location.search, document.title);
    }, 60);
    return () => window.clearTimeout(timer);
  }, [location.pathname, location.search]);

  const handleExitComplete = () => {
    if (window.__lenis) {
      window.__lenis.scrollTo(0, { immediate: true, force: true });
    }
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant' as ScrollBehavior,
    });
    (window as any).__pageTransitionActive = false;

    // Refresh ScrollTrigger so all pins and triggers re-measure cleanly for the incoming page
    try {
      ScrollTrigger.refresh();
    } catch {
      // Ignore if uninitialized
    }
  };

  const routesElement = useRoutes(
    [
      { path: '/', element: <Home /> },
      { path: '/about-us', element: <AboutUs /> },
      { path: '/barristers', element: <Barristers /> },
      { path: '/barristers/:slug', element: <BarristerDetail /> },
      { path: '/specialties', element: <Specialties /> },
      { path: '/specialties/:slug', element: <PracticeAreaDetail /> },
      { path: '/international', element: <International /> },
      { path: '/apprenticeship-and-clerkship', element: <Readership /> },
      { path: '/readership', element: <Navigate to="/apprenticeship-and-clerkship" replace /> },
      { path: '/contact', element: <Contact /> },
      { path: '/thought-leadership', element: <ThoughtLeadership /> },
      { path: '/insights', element: <Insights /> },
      { path: '/insights/:slug', element: <InsightDetail /> },
      { path: '/privacy-statement', element: <PrivacyStatement /> },
      { path: '*', element: <Navigate to="/" replace /> },
    ],
    location
  );

  return (
    <div className="flex flex-col min-h-screen font-aeonik text-[#272727] bg-white selection:bg-[#C6B39A]/30 selection:text-[#272727] overflow-x-hidden">
      <InitialLoader />
      <SeoSchemaManager />
      <Header />
      <main className="flex-1 flex flex-col relative w-full">
        <AnimatePresence mode="wait" initial={false} onExitComplete={handleExitComplete}>
          {routesElement && (
            <PageTransition key={location.pathname}>
              {routesElement}
            </PageTransition>
          )}
        </AnimatePresence>
      </main>
      {!isTimeLoopPage && <Footer />}
      <AccessibilityWidget />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <Router>
      <ScrollToTop />
      <MainLayout />
    </Router>
  );
};

export default App;
