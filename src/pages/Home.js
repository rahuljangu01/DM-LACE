import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import {
  ArrowRight,
  Sparkles,
  Crown,
  Gem,
  Palette,
  ShieldCheck,
  Award,
  MessageCircle,
  Phone,
  Quote
} from 'lucide-react';

const STUDIO_SPECS = [
  {
    key: 'Zari',
    label: 'Bridal Zari',
    title: 'Royal Crimson & Metallic Kasab Borders',
    desc: 'High-lustre kasab and golden thread borders woven for bridal lehengas, heavy sarees, and festive dupattas.',
    img: '/zari2.jpg',
    width: '1.5" to 4.5"',
    base: 'Silk / Velvet / Organza',
    finish: 'Antique & Pearl Zari',
    dispatch: 'Made in Surat',
    accentBg: 'from-rose-700 to-red-800',
    tintBg: 'bg-rose-50 border-rose-200',
    badgeText: 'text-rose-700',
  },
  {
    key: 'Cotton',
    label: 'Cotton Schiffli',
    title: 'Peacock-Soft Eyelet & Scalloped Cotton Lace',
    desc: 'Skin-friendly fine combed cotton trims with crisp Schiffli borework designed for summer kurtis and ethnic suits.',
    img: '/cotton.jpg',
    width: '0.75" to 3.5"',
    base: '100% Cambric Cotton',
    finish: 'Scalloped Eyelet',
    dispatch: 'Made in Surat',
    accentBg: 'from-emerald-700 to-teal-800',
    tintBg: 'bg-emerald-50 border-emerald-200',
    badgeText: 'text-emerald-700',
  },
  {
    key: 'Sequence',
    label: 'Sequin Work',
    title: 'Rani-Plum & Champagne Shimmer Trims',
    desc: 'Micro-sequin champagne and rose-gold embroidered edges crafted to catch stage lighting without snagging fabric.',
    img: '/seq1.jpg',
    width: '1" to 4"',
    base: 'Georgette / Mono-Net',
    finish: 'Micro-Sequin Shimmer',
    dispatch: 'Made in Surat',
    accentBg: 'from-fuchsia-700 to-purple-800',
    tintBg: 'bg-fuchsia-50 border-fuchsia-200',
    badgeText: 'text-fuchsia-700',
  },
  {
    key: 'Gota Patti',
    label: 'Gota Patti',
    title: 'Marigold & Festive Mirror Gota Borders',
    desc: 'Crisp metallic ribbon borders and triangular kiran edgings tailored for Haldi, Mehendi, and festive ensembles.',
    img: '/gota1.jpg',
    width: '0.5" to 3"',
    base: 'Lurex Metallic Foil',
    finish: 'Kiran & Mirror Foil',
    dispatch: 'Made in Surat',
    accentBg: 'from-amber-600 to-orange-700',
    tintBg: 'bg-amber-50 border-amber-200',
    badgeText: 'text-amber-700',
  },
];

const Home = () => {
  const [activeStudio, setActiveStudio] = useState(0);
  const currentStudio = STUDIO_SPECS[activeStudio];

  const collections = [
    {
      icon: Crown,
      title: 'Bridal Zari Borders',
      query: 'Zari',
      subtitle: 'Heavy Crimson & Gold Borders',
      count: '4 Styles',
      img: '/bridle.jpg',
      accentClass: 'from-rose-700 to-red-800 border-rose-200',
      pillClass: 'bg-rose-600 text-white',
    },
    {
      icon: Gem,
      title: 'Cotton Schiffli',
      query: 'Cotton',
      subtitle: 'Breathable Eyelet & Pastel Trims',
      count: '4 Styles',
      img: '/cotton1.jpg',
      accentClass: 'from-emerald-700 to-teal-800 border-emerald-200',
      pillClass: 'bg-emerald-600 text-white',
    },
    {
      icon: Sparkles,
      title: 'Sequin & Shimmer',
      query: 'Sequence',
      subtitle: 'Festive & Partywear Borders',
      count: '3 Styles',
      img: '/seq2.webp',
      accentClass: 'from-fuchsia-700 to-purple-800 border-fuchsia-200',
      pillClass: 'bg-fuchsia-700 text-white',
    },
    {
      icon: Palette,
      title: 'Gota Patti',
      query: 'Gota Patti',
      subtitle: 'Traditional Rajasthani Heritage',
      count: '4 Styles',
      img: '/gota2.jpg',
      accentClass: 'from-amber-600 to-orange-700 border-amber-200',
      pillClass: 'bg-amber-600 text-white',
    },
  ];

  const craftSteps = [
    {
      step: '01',
      title: 'CAD Pattern & Punching',
      desc: 'In-house designers convert motifs and sketches into high-precision stitch files.',
      badgeBg: 'bg-amber-400 text-[#2E0915]',
    },
    {
      step: '02',
      title: 'Multi-Head Loom Craft',
      desc: 'Computerized embroidery looms weaving smooth golden zari and silk thread.',
      badgeBg: 'bg-rose-400 text-white',
    },
    {
      step: '03',
      title: 'Manual 100% QC Check',
      desc: 'Every meter inspected carefully for shine uniformity and clean edges.',
      badgeBg: 'bg-emerald-400 text-[#042F2E]',
    },
    {
      step: '04',
      title: 'Finishing & Dispatch',
      desc: 'Cleanly finished couture rolls packed and shipped across India.',
      badgeBg: 'bg-fuchsia-400 text-white',
    },
  ];

  const studioHighlights = [
    { img: '/zari1.jpg', label: 'Bridal Pearl Zari', tag: 'Wedding' },
    { img: '/cotton3.jpg', label: 'Pastel Cotton Trim', tag: 'Schiffli' },
    { img: '/fancy.jpg', label: 'Floral Resham Work', tag: 'Couture' },
    { img: '/zari4.jpg', label: 'Velvet Gold Border', tag: 'Bridal' },
  ];

  const testimonials = [
    {
      quote: 'Their antique zari tone matches our bridal silk lehengas every single batch without variation.',
      author: 'Meera Couture Studio',
      city: 'Jaipur, Rajasthan',
      borderClass: 'border-l-4 border-l-rose-600',
    },
    {
      quote: 'Cleanest scalloped cotton Schiffli and vibrant festive laces we have sourced from Surat.',
      author: 'Aarav Ethnic House',
      city: 'Ahmedabad, Gujarat',
      borderClass: 'border-l-4 border-l-emerald-600',
    },
    {
      quote: 'Authentic craftsmanship, crisp finishing, and reliable dispatch from their Pandesara unit.',
      author: 'Noor Bridal House',
      city: 'Chandni Chowk, Delhi',
      borderClass: 'border-l-4 border-l-amber-600',
    },
  ];

  return (
    <>
      <Helmet>
        <title>DM Lace Surat | Bridal Zari, Cotton Schiffli &amp; Gota Patti Lace Manufacturer</title>
        <meta
          name="description"
          content="DM Lace Surat is a wholesale lace manufacturer in GIDC Pandesara, Surat since 2021. Direct factory showcase of Bridal Zari borders, Cotton Schiffli, Gota Patti, and Sequin saree laces."
        />
        <meta
          name="keywords"
          content="DM Lace Surat, lace manufacturer Surat, bridal zari border wholesale, cotton schiffli lace, gota patti trim, sequin saree border, Pandesara lace factory"
        />
        <link rel="canonical" href="https://dm-lace.vercel.app/" />
        <meta property="og:title" content="DM Lace Surat | Bridal Zari &amp; Designer Lace Manufacturer" />
        <meta property="og:description" content="Explore 1,000+ Bridal Zari borders, Cotton Schiffli trims &amp; Gota Patti laces crafted in Surat." />
        <meta property="og:url" content="https://dm-lace.vercel.app/" />
        <meta property="og:image" content="https://dm-lace.vercel.app/bridle.jpg" />
      </Helmet>

      <div className="text-[#231217] overflow-hidden">
        {/* ====== ROYAL MAROON & PLUM COUTURE HERO ====== */}
        <section className="relative bg-gradient-to-br from-[#4A0D1D] via-[#340918] to-[#1F0B2E] text-white pt-28 pb-16 md:pt-36 md:pb-24 px-4 md:px-8 overflow-hidden">
          <img
            src="/fancy.jpg"
            alt=""
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover opacity-20 mix-blend-soft-light pointer-events-none"
          />
          <div className="absolute -top-24 -left-24 w-80 h-80 rounded-full bg-rose-500/20 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 right-0 w-96 h-96 rounded-full bg-amber-400/15 blur-3xl pointer-events-none" />

          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="lg:col-span-7 space-y-6"
            >
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-amber-400/20 to-rose-400/20 border border-amber-300/40 text-amber-200 text-xs font-semibold tracking-wide">
                <Sparkles size={14} className="text-amber-300" />
                <span>Est. 2021 • GIDC Pandesara, Surat</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.06] tracking-tight">
                Vibrant Bridal Laces &amp;{' '}
                <span className="font-serif italic font-semibold text-gold-gradient">
                  Royal Couture Trims
                </span>
              </h1>

              <p className="text-rose-100/90 text-base md:text-lg max-w-xl leading-relaxed">
                Dedicated Surat manufacturing studio showcasing colourful Bridal Zari borders, Cotton Schiffli,
                Rajasthani Gota Patti, and festive Sequin laces crafted with precision since 2021.
              </p>

              <div className="flex flex-col sm:flex-row gap-3.5 pt-1">
                <Link
                  to="/designs"
                  className="inline-flex items-center justify-center gap-2.5 bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 text-[#2E0915] px-7 py-3.5 rounded-full font-bold text-sm hover:brightness-105 transition-all shadow-lg"
                >
                  <span>Explore Design Showcase</span>
                  <ArrowRight size={17} />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2.5 border border-rose-200/35 bg-white/10 hover:bg-white/20 text-white px-7 py-3.5 rounded-full font-semibold text-sm transition-all"
                >
                  <span>Visit or Contact Studio</span>
                </Link>
              </div>

              <div className="grid grid-cols-3 gap-6 pt-6 border-t border-white/15 max-w-lg">
                <div>
                  <p className="text-2xl sm:text-3xl font-extrabold text-amber-300">5+</p>
                  <p className="text-xs text-rose-200/80 mt-0.5">Years Craft</p>
                </div>
                <div>
                  <p className="text-2xl sm:text-3xl font-extrabold text-rose-300">1,000+</p>
                  <p className="text-xs text-rose-200/80 mt-0.5">Patterns Crafted</p>
                </div>
                <div>
                  <p className="text-2xl sm:text-3xl font-extrabold text-emerald-300">500+</p>
                  <p className="text-xs text-rose-200/80 mt-0.5">Boutique Partners</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="lg:col-span-5 relative"
            >
              <div className="relative rounded-3xl overflow-hidden border-2 border-amber-300/50 bg-[#2E0915] shadow-2xl aspect-[4/5]">
                <video
                  src="/lace-video.mp4"
                  poster="/bridle.jpg"
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2E0915]/85 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-3">
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-widest text-amber-300">
                      Surat Couture Reel
                    </span>
                    <p className="text-white font-serif text-lg mt-0.5">Multi-Head Embroidery Studio</p>
                  </div>
                  <Link
                    to="/designs"
                    className="shrink-0 w-10 h-10 rounded-full bg-gradient-to-r from-amber-400 to-rose-400 text-[#2E0915] flex items-center justify-center hover:scale-105 transition-transform shadow-md"
                    aria-label="Open designs"
                  >
                    <ArrowRight size={18} />
                  </Link>
                </div>
              </div>

              <div className="hidden sm:flex items-center gap-3 absolute -bottom-5 -left-6 bg-gradient-to-r from-white to-rose-50 text-[#231217] p-3 rounded-2xl shadow-xl border border-rose-200 max-w-[240px]">
                <img
                  src="/zari2.jpg"
                  alt="Emerald Gold Kasab Zari Border Roll"
                  className="w-12 h-12 rounded-xl object-cover shrink-0"
                />
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-rose-700">
                    Signature #DM-ZR-02
                  </p>
                  <p className="text-xs font-bold leading-snug">Surat Atelier Original</p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ====== COLORFUL JEWEL MARQUEE RIBBON ====== */}
        <div className="bg-gradient-to-r from-[#881337] via-[#9D174D] to-[#B45309] border-y border-amber-300/40 py-3.5 overflow-hidden">
          <div className="marquee-track text-xs font-bold uppercase tracking-[0.2em] text-amber-100">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex items-center gap-8 pr-8">
                <span className="flex items-center gap-2"><Sparkles size={13} className="text-amber-300" /> Bridal Crimson Zari</span>
                <span className="flex items-center gap-2"><Sparkles size={13} className="text-amber-300" /> Cotton Schiffli Lace</span>
                <span className="flex items-center gap-2"><Sparkles size={13} className="text-amber-300" /> Rajasthani Gota Patti</span>
                <span className="flex items-center gap-2"><Sparkles size={13} className="text-amber-300" /> Rani Pink &amp; Sequin Trims</span>
                <span className="flex items-center gap-2"><Sparkles size={13} className="text-amber-300" /> Custom CAD Punching</span>
                <span className="flex items-center gap-2"><Sparkles size={13} className="text-amber-300" /> GIDC Pandesara Surat</span>
              </div>
            ))}
          </div>
        </div>

        {/* ====== INTERACTIVE COLORFUL FABRIC STUDIO ====== */}
        <section className="py-16 md:py-24 px-4 md:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-rose-700">
                  Interactive Lookbook
                </p>
                <h2 className="text-3xl md:text-4xl font-bold text-[#231217] mt-1.5">
                  Fabric <span className="font-serif italic text-rose-700">Atelier Showcase</span>
                </h2>
              </div>

              <div className="flex flex-wrap gap-2">
                {STUDIO_SPECS.map((item, idx) => (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => setActiveStudio(idx)}
                    className={`px-4 py-2 rounded-full text-xs font-bold border transition-all ${
                      activeStudio === idx
                        ? `bg-gradient-to-r ${item.accentBg} text-white border-transparent shadow-md`
                        : 'bg-white text-[#5E454D] border-rose-200 hover:border-rose-400'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={currentStudio.key}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="atelier-card rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-12"
              >
                <div className="lg:col-span-5 aspect-[4/3] lg:aspect-auto bg-rose-100 overflow-hidden">
                  <img
                    src={currentStudio.img}
                    alt={currentStudio.title}
                    className="w-full h-full object-cover min-h-[280px]"
                  />
                </div>

                <div className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-between space-y-6">
                  <div>
                    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-bold ${currentStudio.tintBg} ${currentStudio.badgeText}`}>
                      <Sparkles size={13} /> Craft Highlight
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-bold text-[#231217] mt-3">
                      {currentStudio.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[#5E454D] mt-2 leading-relaxed">
                      {currentStudio.desc}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                    <div className={`p-3.5 rounded-2xl border ${currentStudio.tintBg}`}>
                      <p className="text-[11px] font-medium text-[#5E454D]">Width Range</p>
                      <p className="text-sm font-bold text-[#231217] mt-0.5">{currentStudio.width}</p>
                    </div>
                    <div className={`p-3.5 rounded-2xl border ${currentStudio.tintBg}`}>
                      <p className="text-[11px] font-medium text-[#5E454D]">Base Fabric</p>
                      <p className="text-sm font-bold text-[#231217] mt-0.5">{currentStudio.base}</p>
                    </div>
                    <div className={`p-3.5 rounded-2xl border ${currentStudio.tintBg}`}>
                      <p className="text-[11px] font-medium text-[#5E454D]">Signature Style</p>
                      <p className="text-sm font-bold text-[#231217] mt-0.5">{currentStudio.finish}</p>
                    </div>
                    <div className={`p-3.5 rounded-2xl border ${currentStudio.tintBg}`}>
                      <p className="text-[11px] font-medium text-[#5E454D]">Origin</p>
                      <p className="text-sm font-bold text-emerald-700 mt-0.5">{currentStudio.dispatch}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-3 pt-2">
                    <Link
                      to={`/designs?category=${encodeURIComponent(currentStudio.key)}`}
                      className={`inline-flex items-center gap-2 bg-gradient-to-r ${currentStudio.accentBg} text-white font-bold text-xs uppercase tracking-wider px-6 py-3 rounded-full hover:brightness-110 transition-all shadow-md`}
                    >
                      <span>View {currentStudio.label} Gallery</span>
                      <ArrowRight size={15} />
                    </Link>
                    <a
                      href={`https://wa.me/919904630621?text=${encodeURIComponent(
                        `Hi DM Lace Surat, I saw ${currentStudio.title} on your showcase website and would like to connect.`
                      )}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs uppercase tracking-wider px-5 py-3 rounded-full transition-colors"
                    >
                      <MessageCircle size={15} />
                      <span>Chat on WhatsApp</span>
                    </a>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </section>

        {/* ====== JEWEL-TONED COLLECTIONS GRID ====== */}
        <section className="py-16 md:py-20 px-4 md:px-8 bg-gradient-to-br from-[#FFF0EB] via-[#FCE8F3] to-[#ECFDF5] border-y border-rose-200/70">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-amber-700">
                  Vibrant Categories
                </p>
                <h2 className="text-3xl md:text-4xl font-bold text-[#231217] mt-1.5">
                  Browse by <span className="font-serif italic text-rose-700">Collection</span>
                </h2>
              </div>
              <Link
                to="/designs"
                className="inline-flex items-center gap-2 text-sm font-bold text-rose-800 hover:text-amber-700 transition-colors"
              >
                <span>Open Full Showcase (19 Patterns)</span>
                <ArrowRight size={16} />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {collections.map((item, idx) => (
                <Link
                  key={idx}
                  to={`/designs?category=${encodeURIComponent(item.query)}`}
                  className={`group rounded-3xl overflow-hidden border bg-white hover:-translate-y-1.5 hover:shadow-xl transition-all duration-300 ${item.accentClass.split(' ')[2]}`}
                >
                  <div className="relative aspect-[4/4] overflow-hidden bg-rose-50">
                    <img
                      src={item.img}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className={`absolute top-3 right-3 px-3 py-1 rounded-full text-[11px] font-bold shadow ${item.pillClass}`}>
                      {item.count}
                    </span>
                  </div>
                  <div className="p-5 flex items-center justify-between gap-3">
                    <div>
                      <h3 className="text-base font-bold text-[#231217]">{item.title}</h3>
                      <p className="text-xs text-[#5E454D] mt-0.5">{item.subtitle}</p>
                    </div>
                    <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${item.accentClass.split(' ').slice(0, 2).join(' ')} text-white flex items-center justify-center shrink-0 shadow`}>
                      <item.icon size={17} />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ====== PEACOCK EMERALD & INDIGO CRAFTSMANSHIP PROCESS ====== */}
        <section className="py-16 md:py-22 px-4 md:px-8 bg-gradient-to-br from-[#063A32] via-[#0F4C45] to-[#1E1B4B] text-white">
          <div className="max-w-7xl mx-auto">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-amber-300">
                Inside Our Surat Factory
              </p>
              <h2 className="text-3xl md:text-4xl font-bold mt-1.5">
                How Every Lace Roll is <span className="font-serif italic text-gold-gradient">Perfected</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {craftSteps.map((s) => (
                <div
                  key={s.step}
                  className="rounded-3xl p-6 bg-white/10 backdrop-blur-sm border border-white/15 space-y-3 hover:bg-white/15 transition-colors"
                >
                  <span className={`inline-flex px-3 py-1 rounded-full text-xs font-extrabold ${s.badgeBg}`}>
                    STEP {s.step}
                  </span>
                  <h3 className="text-base font-bold text-white">{s.title}</h3>
                  <p className="text-xs text-emerald-100/85 leading-relaxed">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ====== CURATED STUDIO HIGHLIGHTS + BUYER REVIEWS SHOWCASE ====== */}
        <section className="py-16 md:py-24 px-4 md:px-8 bg-gradient-to-br from-[#FEF3C7]/70 via-[#FCE7F3]/75 to-[#EDE9FE]/75 border-y border-rose-200/70">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* 4-Card Visual Lookbook Collage */}
            <div className="lg:col-span-6 space-y-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-rose-700">
                  Studio Gallery
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#231217] mt-1">
                  Handpicked <span className="font-serif italic text-rose-700">Lace Finishes</span>
                </h2>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {studioHighlights.map((item, idx) => (
                  <Link
                    key={idx}
                    to="/designs"
                    className="group relative rounded-2xl overflow-hidden border border-rose-200 shadow-md aspect-square"
                  >
                    <img
                      src={item.img}
                      alt={item.label}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#2E0915]/85 via-transparent to-transparent" />
                    <div className="absolute bottom-3 left-3 right-3">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-amber-300">
                        {item.tag}
                      </span>
                      <p className="text-white text-xs sm:text-sm font-bold leading-snug">{item.label}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Partner Testimonials */}
            <div className="lg:col-span-6 space-y-4">
              <div className="mb-2">
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-amber-700">
                  Trusted Nationwide
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#231217] mt-1">
                  What Buyers Say About <span className="font-serif italic text-rose-700">DM Lace</span>
                </h2>
              </div>

              {testimonials.map((t, idx) => (
                <div key={idx} className={`atelier-card rounded-2xl p-5 sm:p-6 space-y-2.5 ${t.borderClass}`}>
                  <Quote size={18} className="text-amber-600" />
                  <p className="text-sm text-[#231217] leading-relaxed italic">&ldquo;{t.quote}&rdquo;</p>
                  <div className="pt-1 flex items-center justify-between text-xs">
                    <span className="font-bold text-[#231217]">{t.author}</span>
                    <span className="text-[#5E454D]">{t.city}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ====== ROYAL SAPPHIRE-BURGUNDY CTA BANNER ====== */}
        <section className="px-4 md:px-8 py-16 md:py-20">
          <div className="max-w-7xl mx-auto rounded-3xl bg-gradient-to-br from-[#2E1065] via-[#581C43] to-[#7C2D12] text-white p-8 sm:p-12 md:p-14 text-center relative overflow-hidden border border-amber-300/35 shadow-xl">
            <div className="relative z-10 max-w-2xl mx-auto space-y-5">
              <div className="w-12 h-12 rounded-2xl bg-amber-400/20 border border-amber-300/40 text-amber-300 flex items-center justify-center mx-auto">
                <Award size={22} />
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
                Explore Our Full Surat{' '}
                <span className="font-serif italic text-gold-gradient">Couture Collection</span>
              </h2>
              <p className="text-rose-100 text-sm md:text-base">
                Connect with our GIDC Pandesara unit for bespoke dyeing, custom punching, or factory visits.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2">
                <a
                  href="tel:+919904630621"
                  className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-amber-400 to-yellow-300 text-[#2E0915] px-7 py-3.5 rounded-full font-bold text-sm hover:brightness-105 transition-all w-full sm:w-auto shadow-lg"
                >
                  <Phone size={16} />
                  <span>Call: +91 99046 30621</span>
                </a>
                <Link
                  to="/designs"
                  className="inline-flex items-center justify-center gap-2 border border-white/30 bg-white/10 hover:bg-white/20 text-white px-7 py-3.5 rounded-full font-semibold text-sm transition-all w-full sm:w-auto"
                >
                  <ShieldCheck size={16} className="text-amber-300" />
                  <span>View Design Gallery</span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Home;
