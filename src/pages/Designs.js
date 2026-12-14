import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useSearchParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Sparkles, ArrowRight, X, MessageCircle, ZoomIn, Search } from 'lucide-react';

const CATEGORIES = ["All", "Cotton", "Zari", "Sequence", "Gota Patti", "Fancy"];

const Designs = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = searchParams.get('category') || 'All';
  const [activeCategory, setActiveCategory] = useState(initialCat);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDesign, setSelectedDesign] = useState(null);

  useEffect(() => {
    const paramCat = searchParams.get('category');
    if (paramCat) setActiveCategory(paramCat);
  }, [searchParams]);

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') setSelectedDesign(null);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, []);

  const designData = useMemo(() => [
    { id: 1, code: "DM-CT-01", category: "Cotton", title: "Schiffli Ivory Border", img: "/cotton1.jpg" },
    { id: 2, code: "DM-CT-02", category: "Cotton", title: "Scalloped Cotton Trim", img: "/cotton2.jpg" },
    { id: 3, code: "DM-CT-03", category: "Cotton", title: "Floral Eyelet Lace", img: "/cotton3.jpg" },
    { id: 4, code: "DM-CT-04", category: "Cotton", title: "Handloom Cotton Edge", img: "/cotton4.jpg" },
    { id: 5, code: "DM-ZR-01", category: "Zari", title: "Royal Bridal Zari", img: "/zari1.jpg" },
    { id: 6, code: "DM-ZR-02", category: "Zari", title: "Gold Kasab Border", img: "/zari2.jpg" },
    { id: 7, code: "DM-ZR-03", category: "Zari", title: "Heritage Wedding Trim", img: "/zari3.jpg" },
    { id: 8, code: "DM-ZR-04", category: "Zari", title: "Antique Zari Patti", img: "/zari4.jpg" },
    { id: 9, code: "DM-SQ-01", category: "Sequence", title: "Champagne Sequin Trim", img: "/seq1.jpg" },
    { id: 10, code: "DM-SQ-02", category: "Sequence", title: "Shimmer Party Border", img: "/seq2.webp" },
    { id: 11, code: "DM-SQ-03", category: "Sequence", title: "Bridal Sitara Lace", img: "/seq3.webp" },
    { id: 12, code: "DM-GP-01", category: "Gota Patti", title: "Rajasthani Gota Trim", img: "/gota1.jpg" },
    { id: 13, code: "DM-GP-02", category: "Gota Patti", title: "Festive Gota Border", img: "/gota2.jpg" },
    { id: 14, code: "DM-GP-03", category: "Gota Patti", title: "Kiran Gota Edge", img: "/gota3.jpg" },
    { id: 15, code: "DM-GP-04", category: "Gota Patti", title: "Royal Mirror Gota", img: "/gota4.jpg" },
    { id: 16, code: "DM-FN-01", category: "Fancy", title: "Boutique Thread Lace", img: "/fancy1.jpg" },
    { id: 17, code: "DM-FN-02", category: "Fancy", title: "Saree Designer Trim", img: "/fancy2.jpg" },
    { id: 18, code: "DM-FN-03", category: "Fancy", title: "Lehenga Heavy Border", img: "/fancy3.jpg" },
    { id: 19, code: "DM-FN-04", category: "Fancy", title: "Multi-Head Embroidered", img: "/fancy4.jpg" },
  ], []);

  const categoryCounts = useMemo(() => {
    const counts = { All: designData.length };
    CATEGORIES.slice(1).forEach(c => {
      counts[c] = designData.filter(d => d.category === c).length;
    });
    return counts;
  }, [designData]);

  const handleSelectCategory = (cat) => {
    setActiveCategory(cat);
    if (cat === 'All') {
      setSearchParams({});
    } else {
      setSearchParams({ category: cat });
    }
  };

  const filteredDesigns = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return designData.filter(item => {
      const matchCat = activeCategory === 'All' || item.category === activeCategory;
      const matchSearch = !q ||
        item.code.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.title.toLowerCase().includes(q);
      return matchCat && matchSearch;
    });
  }, [designData, activeCategory, searchTerm]);

  return (
    <>
      <Helmet>
        <title>Lace Design Gallery | Zari, Cotton & Sequence Borders - DM Lace</title>
        <meta name="description" content="Explore our exclusive archive of designer laces. Wholesale collection of Bridal Zari borders, Cotton Schiffli, Gota Patti, and Sequence trims from Surat." />
      </Helmet>

      <div className="min-h-screen pt-24 md:pt-32 pb-20 px-4 md:px-6 selection:bg-[#D4AF37] selection:text-black font-sans relative z-10">
        <div className="max-w-7xl mx-auto text-center mb-10 md:mb-14">
          <p className="text-[#D4AF37] uppercase tracking-[0.35em] text-[10px] md:text-xs mb-3 flex justify-center items-center gap-2 font-bold">
            <Sparkles className="w-3.5 h-3.5" /> Royal Atelier Archive <Sparkles className="w-3.5 h-3.5" />
          </p>
          <h1 className="text-4xl md:text-6xl font-black text-[#F8F5EE] uppercase tracking-tight mb-4">
            Exclusive <span className="text-gold-gradient italic font-serif">Designs</span>
          </h1>
          <p className="text-gray-300 text-sm md:text-base max-w-xl mx-auto">
            Browse our handcrafted wholesale catalog. Click any pattern to inspect details and request bulk pricing.
          </p>

          {/* Search Bar */}
          <div className="max-w-md mx-auto mt-7 relative">
            <Search className="w-4 h-4 text-[#D4AF37] absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search design code (DM-ZR-01) or style..."
              className="w-full bg-[#110F14] border border-[#D4AF37]/25 focus:border-[#D4AF37] rounded-full py-3 pl-11 pr-4 text-xs md:text-sm text-white placeholder:text-gray-400 outline-none transition-colors"
            />
          </div>

          {/* Category Tabs with Counts */}
          <div className="flex flex-wrap justify-center gap-2 md:gap-3 mt-6">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => handleSelectCategory(cat)}
                className={`px-4 md:px-5 py-2.5 text-xs font-bold uppercase tracking-wider rounded-full transition-all duration-200 border ${
                  activeCategory === cat
                    ? 'bg-gradient-to-r from-[#D4AF37] to-[#E5C76B] text-black border-[#E5C76B] shadow-lg shadow-[#D4AF37]/20'
                    : 'bg-[#110F14] text-gray-200 border-white/15 hover:border-[#D4AF37]/60 hover:text-white'
                }`}
              >
                {cat} <span className={`ml-1 ${activeCategory === cat ? 'text-black/70' : 'text-[#D4AF37]'}`}>({categoryCounts[cat]})</span>
              </button>
            ))}
          </div>
        </div>

        {/* Image Grid */}
        <div className="max-w-6xl mx-auto">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5 md:gap-5"
          >
            {filteredDesigns.map((design) => (
              <button
                key={design.id}
                type="button"
                onClick={() => setSelectedDesign(design)}
                className="relative aspect-[4/5] overflow-hidden rounded-2xl cursor-pointer group border border-[#D4AF37]/20 hover:border-[#D4AF37] transition-all text-left bg-[#110F14] shadow-xl"
              >
                <img
                  src={design.img}
                  alt={`${design.title} - ${design.code}`}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/30 to-transparent" />

                <div className="absolute bottom-0 left-0 right-0 p-3.5 md:p-4">
                  <span className="text-[#E5C76B] text-[10px] font-bold tracking-widest uppercase block">{design.code} • {design.category}</span>
                  <p className="text-white text-xs md:text-sm font-bold tracking-wide mt-0.5">{design.title}</p>
                </div>

                <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/70 border border-[#D4AF37]/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <ZoomIn className="w-4 h-4 text-[#E5C76B]" />
                </div>
              </button>
            ))}
          </motion.div>

          {filteredDesigns.length === 0 && (
            <div className="text-center py-16 bg-[#110F14] rounded-2xl border border-white/10 mt-4">
              <p className="text-gray-300 text-base font-semibold">No lace designs matched "{searchTerm}".</p>
              <button
                type="button"
                onClick={() => { setSearchTerm(''); handleSelectCategory('All'); }}
                className="mt-4 px-6 py-2 rounded-full bg-[#D4AF37] text-black font-bold text-xs uppercase tracking-wider"
              >
                Show All Designs
              </button>
            </div>
          )}
        </div>

        {/* CTA Section */}
        <div className="max-w-4xl mx-auto text-center mt-20 pt-12 border-t border-[#D4AF37]/20">
          <h3 className="text-2xl md:text-3xl font-black text-white uppercase mb-3">
            Need Custom Punching or Bulk Supply?
          </h3>
          <p className="text-gray-300 mb-7 text-sm md:text-base">
            Direct factory rates from GIDC Pandesara, Surat with fast 48–72 hour sampling.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-gradient-to-r from-[#D4AF37] to-[#E5C76B] text-black font-bold text-xs uppercase tracking-widest rounded-full hover:opacity-90 transition-all shadow-lg"
          >
            Get Custom Quote
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Design Lightbox Modal */}
      <AnimatePresence>
        {selectedDesign && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[300] bg-black/85 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setSelectedDesign(null)}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#110F14] border border-[#D4AF37]/40 rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl"
            >
              <div className="relative aspect-[4/3] bg-black">
                <img
                  src={selectedDesign.img}
                  alt={selectedDesign.title}
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => setSelectedDesign(null)}
                  aria-label="Close preview"
                  className="absolute top-3 right-3 w-9 h-9 rounded-full bg-black/80 border border-white/25 text-white flex items-center justify-center hover:bg-[#D4AF37] hover:text-black transition-colors"
                >
                  <X size={18} />
                </button>
              </div>
              <div className="p-6">
                <span className="text-[#E5C76B] text-xs font-bold uppercase tracking-widest">{selectedDesign.code} • {selectedDesign.category}</span>
                <h3 className="text-white text-xl font-black uppercase mt-1">{selectedDesign.title}</h3>
                <p className="text-gray-300 text-xs mt-2">Available for wholesale meters, rolls, and custom dye/zari jobwork at DM Lace Surat.</p>
                <div className="flex flex-wrap gap-3 mt-5">
                  <a
                    href={`https://wa.me/919904630621?text=${encodeURIComponent(`Hi DM Lace Surat, I want a bulk quote for ${selectedDesign.title} (${selectedDesign.code}).`)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 bg-green-600 text-white font-bold text-xs uppercase tracking-wider py-3 px-4 rounded-full hover:bg-green-500 transition-colors"
                  >
                    <MessageCircle size={16} /> Enquire on WhatsApp
                  </a>
                  <Link
                    to="/contact"
                    className="inline-flex items-center justify-center gap-2 bg-[#D4AF37] text-black font-bold text-xs uppercase tracking-wider py-3 px-5 rounded-full hover:bg-[#E5C76B] transition-colors"
                  >
                    Get Quote
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Designs;
