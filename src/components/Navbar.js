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
            ? 'bg-gradient-to-r from-[#3A0C18]/95 via-[#4A0F24]/95 to-[#2D0D2B]/95 backdrop-blur-md border-b border-amber-400/35 shadow-lg shadow-rose-950/25'
            : 'bg-gradient-to-r from-[#3A0C18]/92 via-[#4A0F24]/92 to-[#2D0D2B]/92 backdrop-blur-sm border-b border-white/15'
        }`}
      >
        <motion.div
          style={{ scaleX }}
          className="h-[3px] bg-gradient-to-r from-amber-400 via-pink-500 to-emerald-400 origin-left"
        />

        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex justify-between items-center h-[72px] md:h-[80px]">
            <Link to="/" className="flex items-center gap-3 group">
              <img
                src="/logo.png"
                alt="DM Lace"
                className="h-11 md:h-13 w-auto object-contain transition-transform duration-200 group-hover:scale-105"
                draggable={false}
              />
              <div className="hidden sm:block border-l border-amber-200/25 pl-3">
                <p className="text-white text-sm font-bold tracking-wide leading-tight">DM Lace Surat</p>
                <p className="text-amber-300 text-[11px] font-medium tracking-wider leading-tight">
                  Since 2021 • Royal Bridal Craft
                </p>
              </div>
            </Link>

            <div className="hidden lg:flex items-center gap-1.5 bg-black/20 border border-amber-200/20 p-1.5 rounded-full">
              {navLinks.map((link) => {
                const active = location.pathname === link.path;
                return (
                  <Link
                    key={link.name}
                    to={link.path}
                    className={`px-5 py-2 rounded-full text-xs font-semibold tracking-wide transition-all ${
                      active
                        ? 'bg-gradient-to-r from-amber-400 via-amber-300 to-yellow-400 text-[#2E0915] shadow-md font-bold'
                        : 'text-rose-50 hover:text-white hover:bg-white/15'
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </div>

            <div className="flex items-center gap-3">
              <a
                href="tel:+919904630621"
                className="hidden xl:inline-flex items-center gap-1.5 text-xs font-medium text-rose-100 hover:text-amber-300 transition-colors mr-1"
              >
                <Phone size={13} className="text-amber-300" />
                <span>+91 99046 30621</span>
              </a>

              <Link
                to="/contact"
                className="hidden sm:inline-flex items-center gap-2 bg-gradient-to-r from-amber-400 via-rose-400 to-pink-500 text-white px-5 py-2.5 rounded-full font-bold text-xs tracking-wide hover:brightness-110 transition-all shadow-md"
              >
                <Sparkles size={13} />
                <span>Contact Studio</span>
              </Link>

              <button
                type="button"
                aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
                onClick={() => setIsOpen(!isOpen)}
                className="lg:hidden flex items-center justify-center w-10 h-10 rounded-xl bg-white/10 border border-white/20 text-white hover:bg-white/20 transition-colors"
              >
                {isOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>
      </nav>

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
              className="fixed top-0 right-0 h-full w-80 max-w-[85vw] bg-gradient-to-b from-[#3A0C18] via-[#4A0F24] to-[#230C21] text-white border-l border-amber-400/30 z-[250] lg:hidden p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/15">
                  <img src="/logo.png" alt="DM Lace" className="h-11 w-auto" />
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    aria-label="Close drawer"
                    className="p-2 rounded-xl bg-white/10 text-rose-100 hover:text-white"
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
                            ? 'bg-gradient-to-r from-amber-400 to-yellow-300 text-[#2E0915]'
                            : 'text-rose-50 hover:bg-white/10'
                        }`}
                      >
                        <span>{link.name}</span>
                        <ArrowRight size={16} />
                      </Link>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-3 pt-6 border-t border-white/15">
                <Link
                  to="/contact"
                  onClick={() => setIsOpen(false)}
                  className="block w-full text-center bg-gradient-to-r from-amber-400 via-rose-500 to-pink-600 text-white py-3.5 rounded-full font-bold text-xs uppercase tracking-wider"
                >
                  Request Bulk Quote
                </Link>
                <p className="text-center text-xs text-amber-200/80">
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
