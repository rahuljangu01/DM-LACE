import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useSearchParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Sparkles, ArrowRight, X, MessageCircle, ZoomIn, Search } from 'lucide-react';

const CATEGORIES = ['All', 'Cotton', 'Zari', 'Sequence', 'Gota Patti', 'Fancy'];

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

  const designData = useMemo(
    () => [
      { id: 1, code: 'DM-CT-01', category: 'Cotton', title: 'Schiffli Ivory Border', img: '/cotton1.jpg' },
      { id: 2, code: 'DM-CT-02', category: 'Cotton', title: 'Scalloped Cotton Trim', img: '/cotton2.jpg' },
      { id: 3, code: 'DM-CT-03', category: 'Cotton', title: 'Floral Eyelet Lace', img: '/cotton3.jpg' },
      { id: 4, code: 'DM-CT-04', category: 'Cotton', title: 'Handloom Cotton Edge', img: '/cotton4.jpg' },
      { id: 5, code: 'DM-ZR-01', category: 'Zari', title: 'Royal Bridal Zari', img: '/zari1.jpg' },
      { id: 6, code: 'DM-ZR-02', category: 'Zari', title: 'Gold Kasab Border', img: '/zari2.jpg' },
      { id: 7, code: 'DM-ZR-03', category: 'Zari', title: 'Heritage Wedding Trim', img: '/zari3.jpg' },
      { id: 8, code: 'DM-ZR-04', category: 'Zari', title: 'Antique Zari Patti', img: '/zari4.jpg' },
      { id: 9, code: 'DM-SQ-01', category: 'Sequence', title: 'Champagne Sequin Trim', img: '/seq1.jpg' },
      { id: 10, code: 'DM-SQ-02', category: 'Sequence', title: 'Shimmer Party Border', img: '/seq2.webp' },
      { id: 11, code: 'DM-SQ-03', category: 'Sequence', title: 'Bridal Sitara Lace', img: '/seq3.webp' },
      { id: 12, code: 'DM-GP-01', category: 'Gota Patti', title: 'Rajasthani Gota Trim', img: '/gota1.jpg' },
      { id: 13, code: 'DM-GP-02', category: 'Gota Patti', title: 'Festive Gota Border', img: '/gota2.jpg' },
      { id: 14, code: 'DM-GP-03', category: 'Gota Patti', title: 'Kiran Gota Edge', img: '/gota3.jpg' },
      { id: 15, code: 'DM-GP-04', category: 'Gota Patti', title: 'Royal Mirror Gota', img: '/gota4.jpg' },
      { id: 16, code: 'DM-FN-01', category: 'Fancy', title: 'Boutique Thread Lace', img: '/fancy1.jpg' },
      { id: 17, code: 'DM-FN-02', category: 'Fancy', title: 'Saree Designer Trim', img: '/fancy2.jpg' },
      { id: 18, code: 'DM-FN-03', category: 'Fancy', title: 'Lehenga Heavy Border', img: '/fancy3.jpg' },
      { id: 19, code: 'DM-FN-04', category: 'Fancy', title: 'Multi-Head Embroidered', img: '/fancy4.jpg' },
    ],
    []
  );

  const categoryCounts = useMemo(() => {
    const counts = { All: designData.length };
    CATEGORIES.slice(1).forEach((c) => {
      counts[c] = designData.filter((d) => d.category === c).length;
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
    return designData.filter((item) => {
      const matchCat = activeCategory === 'All' || item.category === activeCategory;
      const matchSearch =
        !q ||
        item.code.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.title.toLowerCase().includes(q);
      return matchCat && matchSearch;
    });
  }, [designData, activeCategory, searchTerm]);

  return (
    <>
      <Helmet>
        <title>Lace Design Gallery | Zari, Cotton &amp; Sequence Borders - DM Lace</title>
        <meta
          name="description"
          content="Explore our exclusive archive of designer laces. Wholesale collection of Bridal Zari borders, Cotton Schiffli, Gota Patti, and Sequence trims from Surat."
        />
      </Helmet>

      <div className="bg-[#FAF7F2] min-h-screen pt-28 md:pt-32 pb-20 px-4 md:px-8">
        {/* Header */}
        <div className="max-w-4xl mx-auto text-center mb-10">
          <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-[#B68932] mb-2">
            <Sparkles size={14} /> Atelier Catalog
          </p>
          <h1 className="text-3xl sm:text-5xl font-bold text-[#181311] tracking-tight">
            Exclusive <span className="font-serif italic text-[#B68932]">Lace Designs</span>
          </h1>
          <p className="text-sm sm:text-base text-[#5E544C] mt-2.5 max-w-xl mx-auto">
            Browse our wholesale patterns. Click any pattern card to zoom in and request factory bulk pricing.
          </p>

          {/* Search Input */}
          <div className="max-w-md mx-auto mt-6 relative">
            <Search size={17} className="text-[#B68932] absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search code (e.g. DM-ZR-01) or style..."
              className="w-full bg-white border border-[#E5DAC8] focus:border-[#B68932] rounded-full py-3 pl-11 pr-4 text-sm text-[#181311] placeholder:text-[#8C8076] outline-none shadow-sm transition-colors"
            />
          </div>

          {/* Category Filter Chips */}
          <div className="flex flex-wrap justify-center gap-2 mt-6">
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => handleSelectCategory(cat)}
                  className={`px-4 py-2 text-xs font-bold rounded-full border transition-all ${
                    active
                      ? 'bg-[#181311] text-white border-[#181311] shadow-md'
                      : 'bg-white text-[#5E544C] border-[#E5DAC8] hover:border-[#B68932] hover:text-[#181311]'
                  }`}
                >
                  {cat}{' '}
                  <span className={active ? 'text-[#E5C76B] ml-1' : 'text-[#B68932] ml-1'}>
                    ({categoryCounts[cat]})
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Design Cards Grid */}
        <div className="max-w-7xl mx-auto">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6"
          >
            {filteredDesigns.map((design) => (
              <button
                key={design.id}
                type="button"
                onClick={() => setSelectedDesign(design)}
                className="group atelier-card rounded-2xl overflow-hidden text-left hover:-translate-y-1 transition-all duration-300"
              >
                <div className="relative aspect-[4/4] overflow-hidden bg-[#EFE8DC]">
                  <img
                    src={design.img}
                    alt={`${design.title} - ${design.code}`}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 text-[#181311] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow">
                    <ZoomIn size={15} />
                  </div>
                  <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-[#181311]/85 text-[#E5C76B] text-[10px] font-bold tracking-wider">
                    {design.code}
                  </span>
                </div>

                <div className="p-4">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#B68932]">
                    {design.category}
                  </span>
                  <h3 className="text-sm font-bold text-[#181311] mt-0.5 truncate">{design.title}</h3>
                </div>
              </button>
            ))}
          </motion.div>

          {filteredDesigns.length === 0 && (
            <div className="text-center py-16 atelier-card rounded-3xl mt-4">
              <p className="text-[#181311] text-base font-semibold">
                No lace designs matched &ldquo;{searchTerm}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchTerm('');
                  handleSelectCategory('All');
                }}
                className="mt-4 px-6 py-2.5 rounded-full bg-[#181311] text-white font-bold text-xs uppercase tracking-wider"
              >
                Show All Designs
              </button>
            </div>
          )}
        </div>

        {/* Custom Order Banner */}
        <div className="max-w-4xl mx-auto text-center mt-16 p-8 md:p-10 rounded-3xl bg-[#F3ECE1] border border-[#E5DAC8]">
          <h2 className="text-2xl md:text-3xl font-bold text-[#181311]">
            Need Custom Punching or Bulk Rolls?
          </h2>
          <p className="text-sm text-[#5E544C] mt-2 mb-6 max-w-lg mx-auto">
            Direct factory pricing from GIDC Pandesara, Surat with fast 48–72 hour custom sample turnaround.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-7 py-3 bg-[#181311] text-white font-bold text-xs uppercase tracking-wider rounded-full hover:bg-[#B68932] transition-colors"
          >
            <span>Request Custom Quote</span>
            <ArrowRight size={15} />
          </Link>
        </div>
      </div>

      {/* Preview Lightbox Modal */}
      <AnimatePresence>
        {selectedDesign && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[300] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setSelectedDesign(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white border border-[#E5DAC8] rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl"
            >
              <div className="relative aspect-[4/3] bg-[#F3ECE1]">
                <img
                  src={selectedDesign.img}
                  alt={selectedDesign.title}
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => setSelectedDesign(null)}
                  aria-label="Close preview"
                  className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white text-[#181311] flex items-center justify-center shadow hover:bg-[#181311] hover:text-white transition-colors"
                >
                  <X size={18} />
                </button>
              </div>
              <div className="p-6">
                <span className="text-xs font-bold uppercase tracking-wider text-[#B68932]">
                  {selectedDesign.code} • {selectedDesign.category}
                </span>
                <h3 className="text-xl font-bold text-[#181311] mt-1">{selectedDesign.title}</h3>
                <p className="text-xs text-[#5E544C] mt-2 leading-relaxed">
                  Available in bulk rolls, custom dye shades, and bespoke zari thread combinations from DM Lace Surat.
                </p>
                <div className="flex flex-wrap gap-3 mt-5">
                  <a
                    href={`https://wa.me/919904630621?text=${encodeURIComponent(
                      `Hi DM Lace Surat, I want a bulk quote for ${selectedDesign.title} (${selectedDesign.code}).`
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 bg-emerald-600 text-white font-bold text-xs uppercase tracking-wider py-3 px-4 rounded-full hover:bg-emerald-700 transition-colors"
                  >
                    <MessageCircle size={15} /> Enquire on WhatsApp
                  </a>
                  <Link
                    to="/contact"
                    className="inline-flex items-center justify-center gap-2 bg-[#181311] text-white font-bold text-xs uppercase tracking-wider py-3 px-5 rounded-full hover:bg-[#B68932] transition-colors"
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
