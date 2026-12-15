import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { Menu, X, ArrowRight, Sparkles, Phone } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 220, damping: 32, restDelta: 0.001 });

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Designs', path: '/designs' },
    { name: 'About Us', path: '/about' },
    { name: 'Contact Us', path: '/contact' },
  ];

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-[200] transition-all duration-300 ${
          scrolled
            ? 'bg-[#181311]/95 backdrop-blur-md border-b border-[#C5A059]/30 shadow-lg shadow-black/20'
            : 'bg-[#181311]/90 backdrop-blur-sm border-b border-white/10'
        }`}
      >
        {/* Reading Scroll Progress Accent */}
        <motion.div
          style={{ scaleX }}
          className="h-[2px] bg-gradient-to-r from-[#B68932] via-[#FFF1B8] to-[#D4AF37] origin-left"
        />

        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex justify-between items-center h-[72px] md:h-[80px]">
            {/* Brand Logo */}
            <Link to="/" className="flex items-center gap-3 group">
              <img
                src="/logo.png"
                alt="DM Lace"
                className="h-11 md:h-13 w-auto object-contain transition-transform duration-200 group-hover:scale-105"
                draggable={false}
              />
              <div className="hidden sm:block border-l border-white/15 pl-3">
                <p className="text-white text-sm font-bold tracking-wide leading-tight">DM Lace Surat</p>
                <p className="text-[#E5C76B] text-[11px] font-medium tracking-wider leading-tight">
                  Since 2021 • GIDC Pandesara
                </p>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1.5 bg-white/5 border border-white/10 p-1.5 rounded-full">
              {navLinks.map((link) => {
                const active = location.pathname === link.path;
                return (
                  <Link
                    key={link.name}
                    to={link.path}
                    className={`px-5 py-2 rounded-full text-xs font-semibold tracking-wide transition-all ${
                      active
                        ? 'bg-gradient-to-r from-[#D4AF37] to-[#E5C76B] text-[#181311] shadow-sm font-bold'
                        : 'text-stone-200 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </div>

            {/* Right CTA & Mobile Button */}
            <div className="flex items-center gap-3">
              <a
                href="tel:+919904630621"
                className="hidden xl:inline-flex items-center gap-1.5 text-xs font-medium text-stone-300 hover:text-[#E5C76B] transition-colors mr-1"
              >
                <Phone size={13} className="text-[#D4AF37]" />
                <span>+91 99046 30621</span>
              </a>

              <Link
                to="/contact"
                className="hidden sm:inline-flex items-center gap-2 bg-gradient-to-r from-[#D4AF37] to-[#E5C76B] text-[#181311] px-5 py-2.5 rounded-full font-bold text-xs tracking-wide hover:brightness-105 transition-all shadow-md"
              >
                <Sparkles size={13} />
                <span>Get Bulk Quote</span>
              </Link>

              <button
                type="button"
                aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
                onClick={() => setIsOpen(!isOpen)}
                className="lg:hidden flex items-center justify-center w-10 h-10 rounded-xl bg-white/10 border border-white/15 text-white hover:bg-white/15 transition-colors"
              >
                {isOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/65 backdrop-blur-sm z-[240] lg:hidden"
              onClick={() => setIsOpen(false)}
            />

            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 260 }}
              className="fixed top-0 right-0 h-full w-80 max-w-[85vw] bg-[#181311] text-white border-l border-[#C5A059]/25 z-[250] lg:hidden p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/10">
                  <img src="/logo.png" alt="DM Lace" className="h-11 w-auto" />
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    aria-label="Close drawer"
                    className="p-2 rounded-xl bg-white/10 text-stone-300 hover:text-white"
                  >
                    <X size={20} />
                  </button>
                </div>

                <div className="space-y-2">
                  {navLinks.map((link) => {
                    const active = location.pathname === link.path;
                    return (
                      <Link
                        key={link.name}
                        to={link.path}
                        onClick={() => setIsOpen(false)}
                        className={`flex items-center justify-between px-4 py-3.5 rounded-xl text-sm font-semibold transition-all ${
                          active
                            ? 'bg-[#D4AF37] text-[#181311]'
                            : 'text-stone-200 hover:bg-white/10'
                        }`}
                      >
                        <span>{link.name}</span>
                        <ArrowRight size={16} />
                      </Link>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-3 pt-6 border-t border-white/10">
                <Link
                  to="/contact"
                  onClick={() => setIsOpen(false)}
                  className="block w-full text-center bg-gradient-to-r from-[#D4AF37] to-[#E5C76B] text-[#181311] py-3.5 rounded-full font-bold text-xs uppercase tracking-wider"
                >
                  Request Bulk Quote
                </Link>
                <p className="text-center text-xs text-stone-400">
                  GIDC Pandesara, Surat • +91 99046 30621
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
