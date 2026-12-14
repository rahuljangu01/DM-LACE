import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { HelmetProvider, Helmet } from 'react-helmet-async'; // SEO
import { Analytics } from '@vercel/analytics/react'; // Vercel Analytics
import { SpeedInsights } from "@vercel/speed-insights/react"; // Speed Insights
import ReactGA from 'react-ga4'; // Google Analytics

// Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import BrandingBadge from './components/BrandingBadge';

// Pages
import Home from './pages/Home';
import Designs from './pages/Designs';
import About from './pages/About';
import Contact from './pages/Contact';

// 1. INITIALIZE GOOGLE ANALYTICS (Aapki ID)
try {
  ReactGA.initialize("G-65LG9VVWHB");
} catch (e) {
  // Ignore GA init errors in restricted environments
}

// 2. SCROLL TO TOP UTILITY
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

// 3. CONDITIONAL FOOTER LOGIC (Home me already 3-col footer embedded hai)
const ConditionalFooter = () => {
  const location = useLocation();
  const showFooterPaths = ['/designs', '/about', '/contact'];
  return showFooterPaths.includes(location.pathname) ? <Footer /> : null;
};

// 4. MAIN CONTENT WRAPPER
function AppContent() {
  const location = useLocation();

  useEffect(() => {
    try {
      ReactGA.send({ 
        hitType: "pageview", 
        page: location.pathname + location.search 
      });
    } catch (e) {
      // Ignore GA tracking errors
    }
  }, [location]);

  return (
    <div className="bg-[#070609] min-h-screen font-sans selection:bg-[#D4AF37] selection:text-black bg-grain relative">
      
      {/* Global SEO Meta Tags */}
      <Helmet>
        <title>DM Lace Surat | Premium Lace Manufacturer & Bulk Supplier</title>
        <meta name="description" content="DM Lace Surat: Leading manufacturer of Zari borders, Cotton laces, and Designer trims since 2021. High-quality jobwork and wholesale supply in Surat." />
        <meta name="keywords" content="Lace manufacturer Surat, Zari border wholesale, Cotton lace factory, DM Lace, Jobwork Surat" />
      </Helmet>

      {/* Tracking Tools */}
      <Analytics />
      <SpeedInsights />

      <ScrollToTop />
      <Navbar />
      
      <main>
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route 
              path="/" 
              element={
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5 }}
                >
                  <Home />
                </motion.div>
              } 
            />
            <Route 
              path="/designs" 
              element={
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5 }}
                >
                  <Designs />
                </motion.div>
              } 
            />
            <Route 
              path="/about" 
              element={
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5 }}
                >
                  <About />
                </motion.div>
              } 
            />
            <Route 
              path="/contact" 
              element={
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5 }}
                >
                  <Contact />
                </motion.div>
              } 
            />
            <Route 
              path="*" 
              element={
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5 }}
                >
                  <Home />
                </motion.div>
              } 
            />
          </Routes>
        </AnimatePresence>
      </main>

      <ConditionalFooter />
      
      {/* Your Agency/Portfolio Badge */}
      <BrandingBadge />
      
    </div>
  );
}

// 5. ROOT APP COMPONENT WITH PROVIDERS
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