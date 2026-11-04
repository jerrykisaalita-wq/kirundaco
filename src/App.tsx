import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import { InitialLoader } from './components/InitialLoader';
import { useAnimeScroll } from './hooks/useAnimeScroll';

import { Home } from './pages/Home';
import { AboutUs } from './pages/AboutUs';
import { Barristers } from './pages/Barristers';
import { BarristerDetail } from './pages/BarristerDetail';
import { Specialties } from './pages/Specialties';
import { International } from './pages/International';
import { Clerk } from './pages/Clerk';
import { Readership } from './pages/Readership';
import { Contact } from './pages/Contact';
import { Insights } from './pages/Insights';
import { InsightDetail } from './pages/InsightDetail';
import { PrivacyStatement } from './pages/PrivacyStatement';

const MainLayout: React.FC = () => {
  useAnimeScroll();

  return (
    <div className="flex flex-col min-h-screen font-aeonik text-[#272727] bg-white selection:bg-[#C6B39A]/30 selection:text-[#272727]">
      <InitialLoader />
      <Header />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about-us" element={<AboutUs />} />
          <Route path="/barristers" element={<Barristers />} />
          <Route path="/barristers/:slug" element={<BarristerDetail />} />
          <Route path="/specialties" element={<Specialties />} />
          <Route path="/international" element={<International />} />
          <Route path="/clerk" element={<Clerk />} />
          <Route path="/readership" element={<Readership />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/insights" element={<Insights />} />
          <Route path="/insights/:slug" element={<InsightDetail />} />
          <Route path="/privacy-statement" element={<PrivacyStatement />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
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
