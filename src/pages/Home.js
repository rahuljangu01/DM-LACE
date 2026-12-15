import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import {
  ArrowRight,
  Sparkles,
  Crown,
  Gem,
  Palette,
  ShieldCheck,
  Truck,
  Award,
  Layers,
  MessageCircle,
  Phone,
  CheckCircle2
} from 'lucide-react';

const Home = () => {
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

  const featuredSwatches = [
    { code: 'DM-ZR-01', title: 'Royal Bridal Zari', category: 'Zari', img: '/zari1.jpg' },
    { code: 'DM-CT-01', title: 'Schiffli Ivory Border', category: 'Cotton', img: '/cotton1.jpg' },
    { code: 'DM-GP-01', title: 'Rajasthani Gota Trim', category: 'Gota Patti', img: '/gota1.jpg' },
    { code: 'DM-SQ-01', title: 'Champagne Sequin Trim', category: 'Sequence', img: '/seq1.jpg' },
  ];

  const advantages = [
    {
      icon: Award,
      title: 'Multi-Head Precision',
      desc: 'High-density stitching with consistent zari tone and clean edges on every roll.',
    },
    {
      icon: ShieldCheck,
      title: '100% QC Checked',
      desc: 'Every meter is inspected before packing so there are zero thread breaks.',
    },
    {
      icon: Layers,
      title: '48–72 Hr Sampling',
      desc: 'Custom punching and physical sample swatches ready quickly for your brand.',
    },
    {
      icon: Truck,
      title: 'Factory-Direct Dispatch',
      desc: 'Competitive wholesale rates straight from GIDC Pandesara, Surat to all of India.',
    },
  ];

  const quickTags = [
    { label: 'Zari Borders', category: 'Zari' },
    { label: 'Cotton Schiffli', category: 'Cotton' },
    { label: 'Sequence Work', category: 'Sequence' },
    { label: 'Gota Patti', category: 'Gota Patti' },
    { label: 'Fancy Laces', category: 'Fancy' },
    { label: 'All Wholesale Trims', category: 'All' },
  ];

  return (
    <>
      <Helmet>
        <title>DM Lace Surat | Best Lace Manufacturer &amp; Wholesale Supplier in India</title>
        <meta
          name="description"
          content="DM Lace Surat: Leading manufacturer of premium Zari borders, Cotton Schiffli laces, and Designer trims. Specialized in bulk supply and high-quality jobwork since 2021."
        />
        <meta
          name="keywords"
          content="Lace manufacturer Surat, Zari border wholesale, Cotton lace factory Surat, Jobwork lace Surat, DM Lace, Designer trims India"
        />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="DM Lace Surat | Premium Lace Manufacturing Studio" />
        <meta property="og:description" content="Explore our exclusive archive of designer laces and Zari borders." />
        <meta property="og:image" content="/logo.png" />
      </Helmet>

      <div className="bg-[#FAF7F2] text-[#181311] overflow-hidden">
        {/* ====== COUTURE SPLIT HERO ====== */}
        <section className="relative bg-[#181311] text-white pt-28 pb-16 md:pt-36 md:pb-24 px-4 md:px-8 overflow-hidden">
          <div
            className="absolute inset-0 opacity-30 pointer-events-none"
            style={{
              backgroundImage:
                'radial-gradient(circle at 18% 25%, rgba(212, 175, 55, 0.22), transparent 45%), radial-gradient(circle at 82% 75%, rgba(212, 175, 55, 0.14), transparent 45%)',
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
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/30 text-[#E5C76B] text-xs font-semibold tracking-wide">
                <Sparkles size={14} />
                <span>Est. 2021 • GIDC Pandesara, Surat</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.08] tracking-tight">
                Handcrafted Bridal Laces &amp;{' '}
                <span className="font-serif italic font-semibold text-gold-gradient">
                  Designer Trims
                </span>
              </h1>

              <p className="text-stone-300 text-base md:text-lg max-w-xl leading-relaxed">
                Direct wholesale manufacturer of fine Zari borders, breathable Cotton Schiffli,
                Gota Patti, and Sequin laces built for bridal couture and ethnic fashion labels.
              </p>

              <div className="flex flex-col sm:flex-row gap-3.5 pt-1">
                <Link
                  to="/designs"
                  className="inline-flex items-center justify-center gap-2.5 bg-gradient-to-r from-[#D4AF37] to-[#E5C76B] text-[#181311] px-7 py-3.5 rounded-full font-bold text-sm hover:brightness-105 transition-all shadow-lg"
                >
                  <span>Explore Design Catalog</span>
                  <ArrowRight size={17} />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2.5 border border-white/25 bg-white/5 hover:bg-white/10 text-white px-7 py-3.5 rounded-full font-semibold text-sm transition-all"
                >
                  <span>Request Bulk Quote</span>
                </Link>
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

            {/* Framed Video / Visual Atelier Showcase */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.65, delay: 0.1 }}
              className="lg:col-span-5 relative"
            >
              <div className="relative rounded-3xl overflow-hidden border border-[#D4AF37]/30 bg-[#231D1A] shadow-2xl aspect-[4/5]">
                <video
                  src="/lace-video.mp4"
                  poster="/bridle.jpg"
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#181311]/90 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-3">
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-widest text-[#E5C76B]">
                      Surat Manufacturing Unit
                    </span>
                    <p className="text-white font-serif text-lg mt-0.5">Multi-Head Embroidery Precision</p>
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
            </motion.div>
          </div>
        </section>

        {/* ====== SPECIALTY RIBBON ====== */}
        <div className="bg-[#F3ECE1] border-y border-[#E5DAC8] py-4 px-4">
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-xs font-semibold text-[#5E544C]">
            <span className="flex items-center gap-2">
              <CheckCircle2 size={14} className="text-[#B68932]" /> Export-Grade Finishing
            </span>
            <span className="flex items-center gap-2">
              <CheckCircle2 size={14} className="text-[#B68932]" /> Custom Dye &amp; Punching
            </span>
            <span className="flex items-center gap-2">
              <CheckCircle2 size={14} className="text-[#B68932]" /> Wholesale Bulk Rolls
            </span>
            <span className="flex items-center gap-2">
              <CheckCircle2 size={14} className="text-[#B68932]" /> Pan-India Delivery
            </span>
          </div>
        </div>

        {/* ====== SIGNATURE COLLECTIONS ====== */}
        <section className="py-16 md:py-24 px-4 md:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#B68932]">
                  Signature Categories
                </p>
                <h2 className="text-3xl md:text-4xl font-bold text-[#181311] mt-1.5">
                  Explore Our <span className="font-serif italic text-[#B68932]">Collections</span>
                </h2>
              </div>
              <Link
                to="/designs"
                className="inline-flex items-center gap-2 text-sm font-bold text-[#181311] hover:text-[#B68932] transition-colors"
              >
                <span>View Full Archive</span>
                <ArrowRight size={16} />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {collections.map((item, idx) => (
                <Link
                  key={idx}
                  to={`/designs?category=${encodeURIComponent(item.query)}`}
                  className="group atelier-card rounded-3xl overflow-hidden flex flex-col hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="relative aspect-[4/4] overflow-hidden bg-[#EFE8DC]">
                    <img
                      src={item.img}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-sm text-[11px] font-bold text-[#181311]">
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
                    <div className="w-9 h-9 rounded-full bg-[#FAF7F2] border border-[#E5DAC8] flex items-center justify-center shrink-0 group-hover:bg-[#B68932] group-hover:text-white transition-colors">
                      <item.icon size={16} />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ====== FEATURED SWATCHES PREVIEW ====== */}
        <section className="py-16 md:py-20 px-4 md:px-8 bg-white border-y border-[#E8DFD1]">
          <div className="max-w-7xl mx-auto">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#B68932]">
                Bestselling Swatches
              </p>
              <h2 className="text-3xl md:text-4xl font-bold text-[#181311] mt-1.5">
                Handpicked <span className="font-serif italic text-[#B68932]">Studio Patterns</span>
              </h2>
              <p className="text-sm text-[#5E544C] mt-2">
                Click any category tag below to filter wholesale trims for sarees, lehengas, and kurtis.
              </p>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-10">
              {featuredSwatches.map((sw) => (
                <Link
                  key={sw.code}
                  to={`/designs?category=${encodeURIComponent(sw.category)}`}
                  className="group rounded-2xl overflow-hidden border border-[#E8DFD1] bg-[#FAF7F2] hover:shadow-lg transition-all"
                >
                  <div className="aspect-square overflow-hidden">
                    <img
                      src={sw.img}
                      alt={sw.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-4">
                    <span className="text-[11px] font-bold text-[#B68932] tracking-wider uppercase">
                      {sw.code}
                    </span>
                    <h3 className="text-sm font-bold text-[#181311] mt-0.5">{sw.title}</h3>
                  </div>
                </Link>
              ))}
            </div>

            <div className="flex flex-wrap justify-center gap-2.5">
              {quickTags.map((tag) => (
                <Link
                  key={tag.label}
                  to={tag.category === 'All' ? '/designs' : `/designs?category=${encodeURIComponent(tag.category)}`}
                  className="px-5 py-2.5 rounded-full atelier-pill text-xs font-semibold text-[#181311] hover:bg-[#181311] hover:text-white hover:border-[#181311] transition-all"
                >
                  {tag.label}
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ====== CRAFTSMANSHIP & ADVANTAGES ====== */}
        <section className="py-16 md:py-24 px-4 md:px-8">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Editorial Visual Pair */}
            <div className="lg:col-span-5 grid grid-cols-2 gap-4 relative">
              <div className="rounded-3xl overflow-hidden border border-[#E8DFD1] shadow-md aspect-[3/4]">
                <img src="/image1.jpg" alt="Detailed Zari Lace Craft" className="w-full h-full object-cover" />
              </div>
              <div className="rounded-3xl overflow-hidden border border-[#E8DFD1] shadow-md aspect-[3/4] mt-8">
                <img src="/machine.jpg" alt="DM Lace Embroidery Unit" className="w-full h-full object-cover" />
              </div>
              <div className="absolute -bottom-4 left-4 bg-[#181311] text-white px-5 py-3.5 rounded-2xl shadow-xl border border-[#D4AF37]/40">
                <p className="text-xl font-extrabold text-[#E5C76B]">100% QC</p>
                <p className="text-[11px] text-stone-300">Inspected Before Dispatch</p>
              </div>
            </div>

            {/* Advantages Copy */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#B68932]">
                  Why Fashion Labels Trust Us
                </p>
                <h2 className="text-3xl md:text-4xl font-bold text-[#181311] mt-1.5">
                  Crafted for Boutiques &amp;{' '}
                  <span className="font-serif italic text-[#B68932]">Bulk Buyers</span>
                </h2>
                <p className="text-sm md:text-base text-[#5E544C] mt-3 leading-relaxed">
                  Operating out of GIDC Industrial Estate in Pandesara, Surat, we combine computerized
                  multi-head embroidery precision with hands-on quality supervision.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {advantages.map((adv, idx) => (
                  <div key={idx} className="atelier-card rounded-2xl p-5 space-y-2.5">
                    <div className="w-10 h-10 rounded-xl bg-[#F3ECE1] text-[#B68932] flex items-center justify-center">
                      <adv.icon size={19} />
                    </div>
                    <h3 className="text-sm font-bold text-[#181311]">{adv.title}</h3>
                    <p className="text-xs text-[#5E544C] leading-relaxed">{adv.desc}</p>
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#B68932] hover:text-[#181311] transition-colors"
                >
                  <span>Read Our Factory Story</span>
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ====== WHOLESALE CTA BANNER ====== */}
        <section className="px-4 md:px-8 pb-20">
          <div className="max-w-7xl mx-auto rounded-3xl bg-[#181311] text-white p-8 sm:p-12 md:p-14 text-center relative overflow-hidden border border-[#C5A059]/30 shadow-xl">
            <div className="relative z-10 max-w-2xl mx-auto space-y-5">
              <div className="w-12 h-12 rounded-2xl bg-[#D4AF37]/15 border border-[#D4AF37]/30 text-[#E5C76B] flex items-center justify-center mx-auto">
                <Crown size={22} />
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">
                Ready for Custom Punching or{' '}
                <span className="font-serif italic text-gold-gradient">Bulk Orders?</span>
              </h2>
              <p className="text-stone-300 text-sm md:text-base">
                Speak directly with our Surat unit for wholesale pricing, dye-matching, and physical sample swatches.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2">
                <a
                  href="tel:+919904630621"
                  className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#D4AF37] to-[#E5C76B] text-[#181311] px-7 py-3.5 rounded-full font-bold text-sm hover:brightness-105 transition-all w-full sm:w-auto"
                >
                  <Phone size={16} />
                  <span>Call: +91 99046 30621</span>
                </a>
                <a
                  href="https://wa.me/919904630621"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white px-7 py-3.5 rounded-full font-bold text-sm transition-all w-full sm:w-auto"
                >
                  <MessageCircle size={16} />
                  <span>WhatsApp Enquiry</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Home;
