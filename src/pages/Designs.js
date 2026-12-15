import React, { useState, useMemo, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useSearchParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import {
  Sparkles,
  ArrowRight,
  X,
  MessageCircle,
  ZoomIn,
  Search,
  ChevronLeft,
  ChevronRight,
  Check,
  Plus,
  ShoppingBag,
  Trash2
} from 'lucide-react';

const CATEGORY_META = {
  All: { gradient: 'from-[#881337] to-[#B45309]', badge: 'bg-rose-700 text-white' },
  Cotton: { gradient: 'from-emerald-700 to-teal-700', badge: 'bg-emerald-700 text-white' },
  Zari: { gradient: 'from-rose-700 to-red-800', badge: 'bg-rose-700 text-white' },
  Sequence: { gradient: 'from-fuchsia-700 to-purple-800', badge: 'bg-fuchsia-700 text-white' },
  'Gota Patti': { gradient: 'from-amber-600 to-orange-700', badge: 'bg-amber-600 text-white' },
  Fancy: { gradient: 'from-indigo-700 to-violet-800', badge: 'bg-indigo-700 text-white' },
};

const CATEGORIES = Object.keys(CATEGORY_META);

const Designs = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = searchParams.get('category') || 'All';
  const [activeCategory, setActiveCategory] = useState(initialCat);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDesign, setSelectedDesign] = useState(null);
  const [sampleTray, setSampleTray] = useState([]);

  useEffect(() => {
    const paramCat = searchParams.get('category');
    if (paramCat) setActiveCategory(paramCat);
  }, [searchParams]);

  const designData = useMemo(
    () => [
      { id: 1, code: 'DM-CT-01', category: 'Cotton', title: 'White Floral Cotton Border', width: '2.5"', base: '100% Cotton', img: '/cotton1.jpg' },
      { id: 2, code: 'DM-CT-02', category: 'Cotton', title: 'Scalloped Bobbin Lace', width: '1.75"', base: 'Cambric Cotton', img: '/cotton2.jpg' },
      { id: 3, code: 'DM-CT-03', category: 'Cotton', title: 'Peach & Ivory Schiffli Lace', width: '3.0"', base: 'Combed Cotton', img: '/cotton3.jpg' },
      { id: 4, code: 'DM-CT-04', category: 'Cotton', title: 'Daisy Eyelet Cotton Trim', width: '1.25"', base: 'Pure Cotton', img: '/cotton4.jpg' },
      { id: 5, code: 'DM-ZR-01', category: 'Zari', title: 'Crimson Pearl Zari Border', width: '3.5"', base: 'Kasab Zari', img: '/zari1.jpg' },
      { id: 6, code: 'DM-ZR-02', category: 'Zari', title: 'Emerald & Gold Kasab Roll', width: '3.0"', base: 'Silk Kasab Zari', img: '/zari2.jpg' },
      { id: 7, code: 'DM-ZR-03', category: 'Zari', title: 'Bridal Motif Zari Trim', width: '4.0"', base: 'Bridal Silk & Pearl', img: '/zari3.jpg' },
      { id: 8, code: 'DM-ZR-04', category: 'Zari', title: 'Rani & Turquoise Velvet Border', width: '3.75"', base: 'Velvet Zari & Pearl', img: '/zari4.jpg' },
      { id: 9, code: 'DM-SQ-01', category: 'Sequence', title: 'Champagne Micro-Sequin Roll', width: '2.5"', base: 'Rose-Gold Sequin', img: '/seq1.jpg' },
      { id: 10, code: 'DM-SQ-02', category: 'Sequence', title: 'Saffron Shimmer Party Lace', width: '3.0"', base: 'Gold Sequin & Net', img: '/seq2.webp' },
      { id: 11, code: 'DM-SQ-03', category: 'Sequence', title: 'Multi-Shade Kundan Paisley Lace', width: '3.5"', base: 'Kundan & Sequin', img: '/seq3.webp' },
      { id: 12, code: 'DM-GP-01', category: 'Gota Patti', title: 'Saffron & Pink Gota Rolls', width: '1.5"', base: 'Kiran Lurex Foil', img: '/gota1.jpg' },
      { id: 13, code: 'DM-GP-02', category: 'Gota Patti', title: 'Gold Mirror Gota Strip', width: '2.25"', base: 'Mirror & Zari', img: '/gota2.jpg' },
      { id: 14, code: 'DM-GP-03', category: 'Gota Patti', title: 'Rani Pink Kiran Gota Trim', width: '1.25"', base: 'Festive Gota Foil', img: '/gota3.jpg' },
      { id: 15, code: 'DM-GP-04', category: 'Gota Patti', title: 'Marigold Diamond Gota Lace', width: '2.0"', base: 'Couture Lurex', img: '/gota4.jpg' },
      { id: 16, code: 'DM-FN-01', category: 'Fancy', title: 'Paisley Resham Border', width: '2.0"', base: 'Resham Thread', img: '/fancy1.jpg' },
      { id: 17, code: 'DM-FN-02', category: 'Fancy', title: 'Vibrant Floral Saree Laces', width: '3.0"', base: 'Multi-Thread Silk', img: '/fancy2.jpg' },
      { id: 18, code: 'DM-FN-03', category: 'Fancy', title: 'Velvet Pearl Bridal Border', width: '4.25"', base: 'Bridal Velvet', img: '/fancy3.jpg' },
      { id: 19, code: 'DM-FN-04', category: 'Fancy', title: 'Festive Multi-Tone Borders', width: '2.5"', base: 'Thread & Zari', img: '/fancy4.jpg' },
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
    if (cat === 'All') setSearchParams({});
    else setSearchParams({ category: cat });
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

  const toggleSampleItem = (design, e) => {
    if (e) e.stopPropagation();
    setSampleTray((prev) =>
      prev.some((d) => d.id === design.id)
        ? prev.filter((d) => d.id !== design.id)
        : [...prev, design]
    );
  };

  const stepLightbox = useCallback(
    (dir) => {
      if (!selectedDesign || filteredDesigns.length <= 1) return;
      const idx = filteredDesigns.findIndex((d) => d.id === selectedDesign.id);
      if (idx === -1) return;
      setSelectedDesign(filteredDesigns[(idx + dir + filteredDesigns.length) % filteredDesigns.length]);
    },
    [selectedDesign, filteredDesigns]
  );

  useEffect(() => {
    const handleKeys = (e) => {
      if (!selectedDesign) return;
      if (e.key === 'Escape') setSelectedDesign(null);
      if (e.key === 'ArrowRight') stepLightbox(1);
      if (e.key === 'ArrowLeft') stepLightbox(-1);
    };
    window.addEventListener('keydown', handleKeys);
    return () => window.removeEventListener('keydown', handleKeys);
  }, [selectedDesign, stepLightbox]);

  const sendSampleTrayToWhatsApp = () => {
    const codesList = sampleTray.map((d) => `• ${d.code} — ${d.title} (${d.width})`).join('\n');
    const text = `Hi DM Lace Surat, please send sample details & wholesale roll pricing for these selected patterns:\n${codesList}`;
    window.open(`https://wa.me/919904630621?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <>
      <Helmet>
        <title>Lace Design Catalog | Wholesale Zari, Cotton Schiffli &amp; Gota Borders — DM Lace Surat</title>
        <meta
          name="description"
          content="Browse DM Lace Surat's wholesale lace design catalog: Bridal Zari borders, Cotton Schiffli trims, Rajasthani Gota Patti ribbons, Sequin laces &amp; saree borders."
        />
        <link rel="canonical" href="https://dm-lace.vercel.app/designs" />
        <meta property="og:title" content="DM Lace Design Catalog | Wholesale Saree &amp; Lehenga Borders" />
        <meta property="og:url" content="https://dm-lace.vercel.app/designs" />
      </Helmet>

      <div className="bg-gradient-to-br from-[#FFF3ED] via-[#FCE8F3] to-[#FFF6EB] min-h-screen pt-28 md:pt-32 pb-28 px-4 md:px-8">
        <div className="max-w-4xl mx-auto text-center mb-10">
          <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-rose-700 mb-2">
            <Sparkles size={14} /> Vibrant Wholesale Archive
          </p>
          <h1 className="text-3xl sm:text-5xl font-bold text-[#231217] tracking-tight">
            Exclusive <span className="font-serif italic text-rose-700">Lace Designs</span>
          </h1>
          <p className="text-sm sm:text-base text-[#5E454D] mt-2.5 max-w-xl mx-auto">
            Select patterns using <strong>+ Select Sample</strong> to request wholesale rates for your whole list on WhatsApp.
          </p>

          <div className="max-w-md mx-auto mt-6 relative">
            <Search size={17} className="text-rose-600 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search code (e.g. DM-ZR-02) or style..."
              className="w-full bg-white border border-rose-200 focus:border-rose-600 rounded-full py-3 pl-11 pr-4 text-sm text-[#231217] placeholder:text-rose-400 outline-none shadow-sm transition-colors"
            />
          </div>

          <div className="flex flex-wrap justify-center gap-2 mt-6">
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat;
              const meta = CATEGORY_META[cat];
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => handleSelectCategory(cat)}
                  className={`px-4 py-2 text-xs font-bold rounded-full border transition-all ${
                    active
                      ? `bg-gradient-to-r ${meta.gradient} text-white border-transparent shadow-md`
                      : 'bg-white text-[#5E454D] border-rose-200 hover:border-rose-400'
                  }`}
                >
                  {cat}{' '}
                  <span className={active ? 'text-amber-200 ml-1' : 'text-rose-700 ml-1'}>
                    ({categoryCounts[cat]})
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="max-w-7xl mx-auto">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6"
          >
            {filteredDesigns.map((design) => {
              const isInTray = sampleTray.some((s) => s.id === design.id);
              const meta = CATEGORY_META[design.category] || CATEGORY_META.All;
              return (
                <div
                  key={design.id}
                  onClick={() => setSelectedDesign(design)}
                  className={`group atelier-card rounded-2xl overflow-hidden text-left cursor-pointer hover:-translate-y-1 transition-all duration-300 ${
                    isInTray ? 'ring-2 ring-rose-600' : ''
                  }`}
                >
                  <div className="relative aspect-[4/4] overflow-hidden bg-rose-100">
                    <img
                      src={design.img}
                      alt={`${design.title} - ${design.code}`}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 text-[#231217] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow">
                      <ZoomIn size={15} />
                    </div>
                    <span className={`absolute top-3 left-3 px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wider shadow ${meta.badge}`}>
                      {design.code}
                    </span>
                  </div>

                  <div className="p-4 space-y-2.5">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-rose-700">
                          {design.category}
                        </span>
                        <span className="text-[11px] font-medium text-[#5E454D]">{design.width}</span>
                      </div>
                      <h3 className="text-sm font-bold text-[#231217] mt-0.5 truncate">{design.title}</h3>
                    </div>

                    <button
                      type="button"
                      onClick={(e) => toggleSampleItem(design, e)}
                      className={`w-full py-2 px-3 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-all ${
                        isInTray
                          ? `bg-gradient-to-r ${meta.gradient} text-white`
                          : 'bg-rose-50 hover:bg-rose-100 text-rose-900 border border-rose-200'
                      }`}
                    >
                      {isInTray ? (
                        <>
                          <Check size={14} /> Added to Sample Bag
                        </>
                      ) : (
                        <>
                          <Plus size={14} /> Select Sample
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </motion.div>

          {filteredDesigns.length === 0 && (
            <div className="text-center py-16 atelier-card rounded-3xl mt-4">
              <p className="text-[#231217] text-base font-semibold">
                No lace designs matched &ldquo;{searchTerm}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchTerm('');
                  handleSelectCategory('All');
                }}
                className="mt-4 px-6 py-2.5 rounded-full bg-rose-700 text-white font-bold text-xs uppercase tracking-wider"
              >
                Show All Designs
              </button>
            </div>
          )}
        </div>

        <div className="max-w-4xl mx-auto text-center mt-16 p-8 md:p-10 rounded-3xl bg-gradient-to-r from-[#4A0D1D] via-[#701A75] to-[#B45309] text-white shadow-xl">
          <h2 className="text-2xl md:text-3xl font-bold">
            Need Custom Punching or Bulk Rolls?
          </h2>
          <p className="text-sm text-rose-100 mt-2 mb-6 max-w-lg mx-auto">
            Direct factory pricing from GIDC Pandesara, Surat with fast 48–72 hour custom sample turnaround.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-7 py-3 bg-amber-400 text-[#2E0915] font-bold text-xs uppercase tracking-wider rounded-full hover:bg-amber-300 transition-colors"
          >
            <span>Request Custom Quote</span>
            <ArrowRight size={15} />
          </Link>
        </div>
      </div>

      <AnimatePresence>
        {sampleTray.length > 0 && (
          <motion.div
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 80, opacity: 0 }}
            className="fixed bottom-4 left-4 right-4 sm:left-1/2 sm:-translate-x-1/2 sm:w-full sm:max-w-2xl z-[180] bg-gradient-to-r from-[#3A0C18] to-[#581148] text-white border border-amber-300/40 rounded-2xl p-4 shadow-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-3"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-400 text-[#2E0915] flex items-center justify-center shrink-0">
                <ShoppingBag size={18} />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-bold">{sampleTray.length} Pattern(s) Selected</p>
                <p className="text-xs text-rose-200 truncate max-w-[260px]">
                  {sampleTray.map((d) => d.code).join(', ')}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setSampleTray([])}
                className="p-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-rose-100"
                title="Clear sample list"
              >
                <Trash2 size={15} />
              </button>
              <button
                type="button"
                onClick={sendSampleTrayToWhatsApp}
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-[#042F2E] font-bold text-xs px-5 py-2.5 rounded-xl transition-colors"
              >
                <MessageCircle size={15} />
                <span>Request Bulk Quote</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {selectedDesign && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[300] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setSelectedDesign(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white border border-rose-200 rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl"
            >
              <div className="relative aspect-[4/3] bg-rose-50">
                <img
                  src={selectedDesign.img}
                  alt={selectedDesign.title}
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => setSelectedDesign(null)}
                  aria-label="Close preview"
                  className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white text-[#231217] flex items-center justify-center shadow hover:bg-rose-700 hover:text-white transition-colors"
                >
                  <X size={18} />
                </button>

                {filteredDesigns.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() => stepLightbox(-1)}
                      aria-label="Previous design"
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 text-[#231217] flex items-center justify-center shadow hover:bg-rose-700 hover:text-white transition-colors"
                    >
                      <ChevronLeft size={18} />
                    </button>
                    <button
                      type="button"
                      onClick={() => stepLightbox(1)}
                      aria-label="Next design"
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 text-[#231217] flex items-center justify-center shadow hover:bg-rose-700 hover:text-white transition-colors"
                    >
                      <ChevronRight size={18} />
                    </button>
                  </>
                )}
              </div>

              <div className="p-6">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-rose-700">
                    {selectedDesign.code} • {selectedDesign.category}
                  </span>
                  <span className="text-xs font-semibold text-[#5E454D]">
                    Width: {selectedDesign.width} • {selectedDesign.base}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-[#231217] mt-1">{selectedDesign.title}</h3>
                <p className="text-xs text-[#5E454D] mt-2 leading-relaxed">
                  Available in 18-meter rolls, custom dye shades, and tailored zari finishes from DM Lace Surat.
                </p>

                <div className="flex flex-wrap gap-2.5 mt-5">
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
                  <button
                    type="button"
                    onClick={(e) => toggleSampleItem(selectedDesign, e)}
                    className="inline-flex items-center justify-center gap-1.5 bg-rose-700 text-white font-bold text-xs uppercase tracking-wider py-3 px-5 rounded-full hover:bg-rose-800 transition-colors"
                  >
                    {sampleTray.some((s) => s.id === selectedDesign.id) ? (
                      <>
                        <Check size={14} /> Selected
                      </>
                    ) : (
                      <>
                        <Plus size={14} /> Sample Bag
                      </>
                    )}
                  </button>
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
