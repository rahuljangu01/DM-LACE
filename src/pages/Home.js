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
  CheckCircle2,
  Ruler,
  Calculator,
  Quote
} from 'lucide-react';

const STUDIO_SPECS = [
  {
    key: 'Zari',
    label: 'Bridal Zari',
    title: 'Royal Metallic & Antique Zari Borders',
    desc: 'High-lustre kasab and golden thread borders woven for bridal lehengas, heavy sarees, and festive dupattas.',
    img: '/zari2.jpg',
    width: '1.5" to 4.5"',
    base: 'Silk / Velvet / Organza',
    moq: '10 Rolls (180m)',
    dispatch: '48 Hours',
  },
  {
    key: 'Cotton',
    label: 'Cotton Schiffli',
    title: 'Breathable Eyelet & Scalloped Cotton Lace',
    desc: 'Skin-friendly fine combed cotton trims with crisp Schiffli borework designed for summer kurtis and ethnic suits.',
    img: '/cotton2.jpg',
    width: '0.75" to 3.5"',
    base: '100% Cambric Cotton',
    moq: '15 Rolls (270m)',
    dispatch: '48 Hours',
  },
  {
    key: 'Sequence',
    label: 'Sequin Work',
    title: 'Shimmer Sequin & Partywear Trims',
    desc: 'Micro-sequin champagne and rose-gold embroidered edges crafted to catch stage lighting without snagging fabric.',
    img: '/seq2.webp',
    width: '1" to 4"',
    base: 'Georgette / Mono-Net',
    moq: '10 Rolls (180m)',
    dispatch: '72 Hours',
  },
  {
    key: 'Gota Patti',
    label: 'Gota Patti',
    title: 'Traditional Rajasthani Kiran & Mirror Gota',
    desc: 'Crisp metallic ribbon borders and triangular kiran edgings tailored for Haldi, Mehendi, and festive ensembles.',
    img: '/gota2.jpg',
    width: '0.5" to 3"',
    base: 'Lurex Metallic Foil',
    moq: '20 Rolls (360m)',
    dispatch: '48 Hours',
  },
];

const Home = () => {
  const [activeStudio, setActiveStudio] = useState(0);
  const [calcCategory, setCalcCategory] = useState('Bridal Zari Borders');
  const [calcRolls, setCalcRolls] = useState(25);

  const currentStudio = STUDIO_SPECS[activeStudio];
  const estimatedMeters = calcRolls * 18;

  const collections = [
    {
      icon: Crown,
      title: 'Bridal Zari Borders',
      query: 'Zari',
      subtitle: 'Heavy Metallic & Wedding Borders',
      count: '4 Styles',
      img: '/bridle.jpg',
    },
    {
      icon: Gem,
      title: 'Cotton Schiffli',
      query: 'Cotton',
      subtitle: 'Breathable Eyelet & Pastel Trims',
      count: '4 Styles',
      img: '/cotton.jpg',
    },
    {
      icon: Sparkles,
      title: 'Sequin & Shimmer',
      query: 'Sequence',
      subtitle: 'Festive & Partywear Borders',
      count: '3 Styles',
      img: '/fancy.jpg',
    },
    {
      icon: Palette,
      title: 'Gota Patti',
      query: 'Gota Patti',
      subtitle: 'Traditional Rajasthani Heritage',
      count: '4 Styles',
      img: '/embo.jpg',
    },
  ];

  const craftSteps = [
    {
      step: '01',
      title: 'CAD Pattern & Punching',
      desc: 'In-house designers convert your sketch or reference swatch into stitch files.',
    },
    {
      step: '02',
      title: 'Multi-Head Loom Production',
      desc: 'Precision computerized embroidery with tension-controlled golden zari.',
    },
    {
      step: '03',
      title: 'Manual 100% QC Inspection',
      desc: 'Every single meter checked for shine uniformity and zero loose threads.',
    },
    {
      step: '04',
      title: 'Roll Finishing & Dispatch',
      desc: 'Neat 18-meter factory rolls packed and shipped across India.',
    },
  ];

  const testimonials = [
    {
      quote: 'Their antique zari tone matches our bridal silk lehengas every single batch without variation.',
      author: 'Meera Couture Studio',
      city: 'Jaipur, Rajasthan',
    },
    {
      quote: '48-hour sample turnaround saved our festive collection launch. Cleanest cotton Schiffli finish in Surat.',
      author: 'Aarav Ethnic House',
      city: 'Ahmedabad, Gujarat',
    },
    {
      quote: 'Direct factory pricing and transparent communication directly on WhatsApp for repeat wholesale rolls.',
      author: 'Noor Bridal House',
      city: 'Chandni Chowk, Delhi',
    },
  ];

  const handleEstimatorWhatsApp = () => {
    const text = `Hi DM Lace Surat, I would like a wholesale quotation for:\nCategory: ${calcCategory}\nQuantity: ${calcRolls} Rolls (~${estimatedMeters} Meters)`;
    window.open(`https://wa.me/919904630621?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <>
      <Helmet>
        <title>DM Lace Surat | Best Lace Manufacturer &amp; Wholesale Supplier in India</title>
        <meta
          name="description"
          content="DM Lace Surat: Leading manufacturer of premium Zari borders, Cotton Schiffli laces, and Designer trims. Specialized in bulk supply and high-quality jobwork since 2021."
        />
        <meta property="og:title" content="DM Lace Surat | Premium Lace Manufacturing Studio" />
        <meta property="og:image" content="/logo.png" />
      </Helmet>

      <div className="bg-[#FAF7F2] text-[#181311] overflow-hidden">
        {/* ====== COUTURE SPLIT HERO WITH SUBTLE TEXTILE BACKDROP ====== */}
        <section className="relative bg-[#161210] text-white pt-28 pb-16 md:pt-36 md:pb-24 px-4 md:px-8 overflow-hidden">
          <img
            src="/bg.jpg"
            alt=""
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover opacity-15 mix-blend-luminosity pointer-events-none"
          />
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'linear-gradient(125deg, rgba(22,18,16,0.96) 35%, rgba(22,18,16,0.82) 70%, rgba(22,18,16,0.95) 100%)',
            }}
          />

          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center relative z-10">
            {/* Hero Copy */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="lg:col-span-7 space-y-6"
            >
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/35 text-[#E5C76B] text-xs font-semibold tracking-wide">
                <Sparkles size={14} />
                <span>Est. 2021 • GIDC Pandesara, Surat</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.06] tracking-tight">
                Handcrafted Bridal Laces &amp;{' '}
                <span className="font-serif italic font-semibold text-gold-gradient">
                  Couture Trims
                </span>
              </h1>

              <p className="text-stone-300 text-base md:text-lg max-w-xl leading-relaxed">
                Factory-direct manufacturer of fine Zari borders, breathable Cotton Schiffli,
                Gota Patti, and Sequin laces trusted by boutiques and wholesale houses across India.
              </p>

              <div className="flex flex-col sm:flex-row gap-3.5 pt-1">
                <Link
                  to="/designs"
                  className="inline-flex items-center justify-center gap-2.5 bg-gradient-to-r from-[#D4AF37] to-[#E5C76B] text-[#181311] px-7 py-3.5 rounded-full font-bold text-sm hover:brightness-105 transition-all shadow-lg"
                >
                  <span>Explore Design Catalog</span>
                  <ArrowRight size={17} />
                </Link>
                <a
                  href="#bulk-estimator"
                  className="inline-flex items-center justify-center gap-2.5 border border-white/25 bg-white/5 hover:bg-white/10 text-white px-7 py-3.5 rounded-full font-semibold text-sm transition-all"
                >
                  <Calculator size={16} className="text-[#E5C76B]" />
                  <span>Estimate Bulk Rolls</span>
                </a>
              </div>

              {/* Hero Metrics */}
              <div className="grid grid-cols-3 gap-6 pt-6 border-t border-white/10 max-w-lg">
                <div>
                  <p className="text-2xl sm:text-3xl font-extrabold text-[#E5C76B]">5+</p>
                  <p className="text-xs text-stone-400 mt-0.5">Years Craft</p>
                </div>
                <div>
                  <p className="text-2xl sm:text-3xl font-extrabold text-[#E5C76B]">1,000+</p>
                  <p className="text-xs text-stone-400 mt-0.5">Patterns Created</p>
                </div>
                <div>
                  <p className="text-2xl sm:text-3xl font-extrabold text-[#E5C76B]">500+</p>
                  <p className="text-xs text-stone-400 mt-0.5">Boutique Partners</p>
                </div>
              </div>
            </motion.div>

            {/* Framed Video + Overlapping Floating Swatch Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="lg:col-span-5 relative"
            >
              <div className="relative rounded-3xl overflow-hidden border border-[#D4AF37]/35 bg-[#231D1A] shadow-2xl aspect-[4/5]">
                <video
                  src="/lace-video.mp4"
                  poster="/bridle.jpg"
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#161210]/90 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-3">
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-widest text-[#E5C76B]">
                      Surat Manufacturing Unit
                    </span>
                    <p className="text-white font-serif text-lg mt-0.5">Multi-Head Embroidery Looms</p>
                  </div>
                  <Link
                    to="/designs"
                    className="shrink-0 w-10 h-10 rounded-full bg-[#D4AF37] text-[#181311] flex items-center justify-center hover:scale-105 transition-transform"
                    aria-label="Open designs"
                  >
                    <ArrowRight size={18} />
                  </Link>
                </div>
              </div>

              {/* Floating Miniature Swatch Medallion (Desktop) */}
              <div className="hidden sm:flex items-center gap-3 absolute -bottom-5 -left-6 bg-white text-[#181311] p-3 rounded-2xl shadow-xl border border-[#E8DFD1] max-w-[235px]">
                <img
                  src="/zari1.jpg"
                  alt="Royal Bridal Zari Swatch"
                  className="w-12 h-12 rounded-xl object-cover shrink-0"
                />
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#B68932]">
                    Bestseller #DM-ZR-01
                  </p>
                  <p className="text-xs font-bold leading-snug">48-Hr Physical Sampling</p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ====== SMOOTH COUTURE MARQUEE RIBBON ====== */}
        <div className="bg-[#F3ECE1] border-y border-[#E5DAC8] py-3.5 overflow-hidden">
          <div className="marquee-track text-xs font-bold uppercase tracking-[0.2em] text-[#5E544C]">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex items-center gap-8 pr-8">
                <span className="flex items-center gap-2"><Sparkles size={13} className="text-[#B68932]" /> Bridal Zari Borders</span>
                <span className="flex items-center gap-2"><Sparkles size={13} className="text-[#B68932]" /> Cotton Schiffli</span>
                <span className="flex items-center gap-2"><Sparkles size={13} className="text-[#B68932]" /> Rajasthani Gota Patti</span>
                <span className="flex items-center gap-2"><Sparkles size={13} className="text-[#B68932]" /> Sequin Party Trims</span>
                <span className="flex items-center gap-2"><Sparkles size={13} className="text-[#B68932]" /> Custom CAD Punching</span>
                <span className="flex items-center gap-2"><Sparkles size={13} className="text-[#B68932]" /> Pan-India Dispatch</span>
              </div>
            ))}
          </div>
        </div>

        {/* ====== INTERACTIVE FABRIC STUDIO LOOKBOOK ====== */}
        <section className="py-16 md:py-24 px-4 md:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#B68932]">
                  Interactive Spec Guide
                </p>
                <h2 className="text-3xl md:text-4xl font-bold text-[#181311] mt-1.5">
                  Fabric <span className="font-serif italic text-[#B68932]">Atelier Studio</span>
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
                        ? 'bg-[#181311] text-white border-[#181311] shadow'
                        : 'bg-white text-[#5E544C] border-[#E5DAC8] hover:border-[#B68932]'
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
                <div className="lg:col-span-5 aspect-[4/3] lg:aspect-auto bg-[#EFE8DC] overflow-hidden">
                  <img
                    src={currentStudio.img}
                    alt={currentStudio.title}
                    className="w-full h-full object-cover min-h-[280px]"
                  />
                </div>

                <div className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-between space-y-6">
                  <div>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F3ECE1] text-[#B68932] text-xs font-bold">
                      <Ruler size={13} /> Wholesale Specification
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-bold text-[#181311] mt-3">
                      {currentStudio.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[#5E544C] mt-2 leading-relaxed">
                      {currentStudio.desc}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                    <div className="p-3.5 rounded-2xl bg-[#FAF7F2] border border-[#E8DFD1]">
                      <p className="text-[11px] font-medium text-[#5E544C]">Width Range</p>
                      <p className="text-sm font-bold text-[#181311] mt-0.5">{currentStudio.width}</p>
                    </div>
                    <div className="p-3.5 rounded-2xl bg-[#FAF7F2] border border-[#E8DFD1]">
                      <p className="text-[11px] font-medium text-[#5E544C]">Base Fabric</p>
                      <p className="text-sm font-bold text-[#181311] mt-0.5">{currentStudio.base}</p>
                    </div>
                    <div className="p-3.5 rounded-2xl bg-[#FAF7F2] border border-[#E8DFD1]">
                      <p className="text-[11px] font-medium text-[#5E544C]">Wholesale MOQ</p>
                      <p className="text-sm font-bold text-[#181311] mt-0.5">{currentStudio.moq}</p>
                    </div>
                    <div className="p-3.5 rounded-2xl bg-[#FAF7F2] border border-[#E8DFD1]">
                      <p className="text-[11px] font-medium text-[#5E544C]">Sample Time</p>
                      <p className="text-sm font-bold text-emerald-700 mt-0.5">{currentStudio.dispatch}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-3 pt-2">
                    <Link
                      to={`/designs?category=${encodeURIComponent(currentStudio.key)}`}
                      className="inline-flex items-center gap-2 bg-[#181311] hover:bg-[#B68932] text-white font-bold text-xs uppercase tracking-wider px-6 py-3 rounded-full transition-colors"
                    >
                      <span>View {currentStudio.label} Swatches</span>
                      <ArrowRight size={15} />
                    </Link>
                    <a
                      href={`https://wa.me/919904630621?text=${encodeURIComponent(
                        `Hi DM Lace Surat, please send sample photos and rates for ${currentStudio.title}.`
                      )}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 bg-[#F3ECE1] hover:bg-[#E5DAC8] text-[#181311] font-bold text-xs uppercase tracking-wider px-5 py-3 rounded-full transition-colors"
                    >
                      <MessageCircle size={15} className="text-emerald-700" />
                      <span>Ask Rate on WhatsApp</span>
                    </a>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </section>

        {/* ====== SIGNATURE COLLECTIONS GRID ====== */}
        <section className="py-16 md:py-20 px-4 md:px-8 bg-white border-y border-[#E8DFD1]">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#B68932]">
                  Curated Categories
                </p>
                <h2 className="text-3xl md:text-4xl font-bold text-[#181311] mt-1.5">
                  Browse by <span className="font-serif italic text-[#B68932]">Collection</span>
                </h2>
              </div>
              <Link
                to="/designs"
                className="inline-flex items-center gap-2 text-sm font-bold text-[#181311] hover:text-[#B68932] transition-colors"
              >
                <span>Open Full Catalog (19 Patterns)</span>
                <ArrowRight size={16} />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {collections.map((item, idx) => (
                <Link
                  key={idx}
                  to={`/designs?category=${encodeURIComponent(item.query)}`}
                  className="group rounded-3xl overflow-hidden border border-[#E8DFD1] bg-[#FAF7F2] hover:-translate-y-1 hover:shadow-lg transition-all duration-300"
                >
                  <div className="relative aspect-[4/4] overflow-hidden bg-[#EFE8DC]">
                    <img
                      src={item.img}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-white/95 text-[11px] font-bold text-[#181311] shadow-sm">
                      {item.count}
                    </span>
                  </div>
                  <div className="p-5 flex items-center justify-between gap-3">
                    <div>
                      <h3 className="text-base font-bold text-[#181311] group-hover:text-[#B68932] transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-xs text-[#5E544C] mt-0.5">{item.subtitle}</p>
                    </div>
                    <div className="w-9 h-9 rounded-full bg-white border border-[#E5DAC8] flex items-center justify-center shrink-0 group-hover:bg-[#B68932] group-hover:text-white transition-colors">
                      <item.icon size={16} />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ====== 4-STEP PRODUCTION PROCESS ====== */}
        <section className="py-16 md:py-20 px-4 md:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#B68932]">
                Inside Our Surat Factory
              </p>
              <h2 className="text-3xl md:text-4xl font-bold text-[#181311] mt-1.5">
                How Every Roll is <span className="font-serif italic text-[#B68932]">Perfected</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {craftSteps.map((s) => (
                <div key={s.step} className="atelier-card rounded-3xl p-6 space-y-3 relative">
                  <span className="text-3xl font-extrabold font-serif text-[#B68932]/35">{s.step}</span>
                  <h3 className="text-base font-bold text-[#181311]">{s.title}</h3>
                  <p className="text-xs text-[#5E544C] leading-relaxed">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ====== INTERACTIVE WHOLESALE ROLL ESTIMATOR + REVIEWS ====== */}
        <section id="bulk-estimator" className="py-16 md:py-24 px-4 md:px-8 bg-[#F3ECE1] border-y border-[#E5DAC8]">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Estimator Card */}
            <div className="lg:col-span-6 atelier-card rounded-3xl p-6 sm:p-9 space-y-6">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#B68932]">
                  <Calculator size={14} /> Instant Order Planner
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#181311] mt-1">
                  Estimate Your <span className="font-serif italic text-[#B68932]">Bulk Requirement</span>
                </h2>
                <p className="text-xs text-[#5E544C] mt-1">
                  1 Standard Factory Roll = 18 Meters. Choose your roll count and request direct factory pricing.
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-[#181311] mb-1.5">
                    Select Lace Category
                  </label>
                  <select
                    value={calcCategory}
                    onChange={(e) => setCalcCategory(e.target.value)}
                    className="w-full bg-[#FAF7F2] border border-[#E5DAC8] rounded-xl px-4 py-3 text-sm font-semibold text-[#181311] outline-none"
                  >
                    <option value="Bridal Zari Borders">Bridal Zari Borders</option>
                    <option value="Cotton Schiffli Lace">Cotton Schiffli Lace</option>
                    <option value="Sequence & Shimmer Trims">Sequence &amp; Shimmer Trims</option>
                    <option value="Gota Patti">Gota Patti</option>
                    <option value="Fancy Designer Trims">Fancy Designer Trims</option>
                  </select>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-semibold mb-2">
                    <span className="text-[#5E544C]">Quantity (Rolls)</span>
                    <span className="text-[#181311] font-bold">{calcRolls} Rolls</span>
                  </div>
                  <input
                    type="range"
                    min="5"
                    max="200"
                    step="5"
                    value={calcRolls}
                    onChange={(e) => setCalcRolls(Number(e.target.value))}
                    className="w-full accent-[#B68932] cursor-pointer"
                  />
                  <div className="flex justify-between text-[11px] text-[#5E544C] mt-1">
                    <span>5 Rolls (Sample Bulk)</span>
                    <span>200 Rolls (Factory Lot)</span>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-[#181311] text-white flex items-center justify-between">
                  <div>
                    <p className="text-xs text-stone-300">Estimated Total Length</p>
                    <p className="text-2xl font-extrabold text-[#E5C76B]">
                      {estimatedMeters.toLocaleString('en-IN')} Meters
                    </p>
                  </div>
                  <CheckCircle2 size={24} className="text-emerald-400" />
                </div>

                <button
                  type="button"
                  onClick={handleEstimatorWhatsApp}
                  className="w-full flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm py-3.5 rounded-full shadow-md transition-colors"
                >
                  <MessageCircle size={17} />
                  <span>Get Factory Rate on WhatsApp</span>
                </button>
              </div>
            </div>

            {/* Partner Testimonials */}
            <div className="lg:col-span-6 space-y-4">
              <div className="mb-2">
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#B68932]">
                  Trusted Nationwide
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#181311] mt-1">
                  What Buyers Say About <span className="font-serif italic text-[#B68932]">DM Lace</span>
                </h2>
              </div>

              {testimonials.map((t, idx) => (
                <div key={idx} className="atelier-card rounded-2xl p-5 sm:p-6 space-y-2.5">
                  <Quote size={18} className="text-[#B68932]" />
                  <p className="text-sm text-[#181311] leading-relaxed italic">&ldquo;{t.quote}&rdquo;</p>
                  <div className="pt-1 flex items-center justify-between text-xs">
                    <span className="font-bold text-[#181311]">{t.author}</span>
                    <span className="text-[#5E544C]">{t.city}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ====== FINAL CTA BANNER ====== */}
        <section className="px-4 md:px-8 py-16 md:py-20">
          <div className="max-w-7xl mx-auto rounded-3xl bg-[#181311] text-white p-8 sm:p-12 md:p-14 text-center relative overflow-hidden border border-[#C5A059]/30 shadow-xl">
            <div className="relative z-10 max-w-2xl mx-auto space-y-5">
              <div className="w-12 h-12 rounded-2xl bg-[#D4AF37]/15 border border-[#D4AF37]/30 text-[#E5C76B] flex items-center justify-center mx-auto">
                <Award size={22} />
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
                Visit Our Surat Unit or Order{' '}
                <span className="font-serif italic text-gold-gradient">Sample Swatches</span>
              </h2>
              <p className="text-stone-300 text-sm md:text-base">
                Speak directly with our Pandesara sales desk for wholesale pricing, dye-matching, and custom jobwork.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2">
                <a
                  href="tel:+919904630621"
                  className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#D4AF37] to-[#E5C76B] text-[#181311] px-7 py-3.5 rounded-full font-bold text-sm hover:brightness-105 transition-all w-full sm:w-auto"
                >
                  <Phone size={16} />
                  <span>Call: +91 99046 30621</span>
                </a>
                <Link
                  to="/designs"
                  className="inline-flex items-center justify-center gap-2 border border-white/25 bg-white/5 hover:bg-white/10 text-white px-7 py-3.5 rounded-full font-semibold text-sm transition-all w-full sm:w-auto"
                >
                  <ShieldCheck size={16} className="text-[#E5C76B]" />
                  <span>Browse 19 Designs</span>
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
