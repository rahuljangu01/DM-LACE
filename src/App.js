import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { HelmetProvider, Helmet } from 'react-helmet-async';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import ReactGA from 'react-ga4';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import BrandingBadge from './components/BrandingBadge';

import Home from './pages/Home';
import Designs from './pages/Designs';
import About from './pages/About';
import Contact from './pages/Contact';

try {
  ReactGA.initialize('G-65LG9VVWHB');
} catch (e) {
  // Ignore GA init errors in restricted environments
}

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

function AppContent() {
  const location = useLocation();

  useEffect(() => {
    try {
      ReactGA.send({
        hitType: 'pageview',
        page: location.pathname + location.search,
      });
    } catch (e) {
      // Ignore GA tracking errors
    }
  }, [location]);

  return (
    <div className="bg-gradient-to-b from-[#FFF4EC] via-[#FDF0F3] to-[#FFF6EA] text-[#231217] min-h-screen flex flex-col font-sans selection:bg-[#9D174D] selection:text-white relative">
      <Helmet>
        <title>DM Lace Surat | Premium Lace Manufacturer &amp; Wholesale Supplier</title>
        <meta
          name="description"
          content="DM Lace Surat: Leading manufacturer of Zari borders, Cotton laces, and Designer trims since 2021. High-quality jobwork and wholesale supply in Surat."
        />
      </Helmet>

      <Analytics />
      <SpeedInsights />

      <ScrollToTop />
      <Navbar />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}><Home /></motion.div>} />
            <Route path="/designs" element={<motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}><Designs /></motion.div>} />
            <Route path="/about" element={<motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}><About /></motion.div>} />
            <Route path="/contact" element={<motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}><Contact /></motion.div>} />
            <Route path="*" element={<Home />} />
          </Routes>
        </AnimatePresence>
      </main>

      <Footer />
      <BrandingBadge />
    </div>
  );
}

function App() {
  return (
    <HelmetProvider>
      <Router>
        <AppContent />
      </Router>
    </HelmetProvider>
  );
}

export default App;
