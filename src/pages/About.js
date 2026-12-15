import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ShieldCheck, Zap, Star, Award, ArrowRight } from 'lucide-react';
import { Helmet } from 'react-helmet-async';

const About = () => {
  const values = [
    {
      icon: Zap,
      title: 'Rapid Sampling',
      desc: 'Physical pattern samples prepared and dispatched within 48–72 hours for buyer approval.',
      bg: 'bg-amber-100 text-amber-700',
    },
    {
      icon: ShieldCheck,
      title: 'Strict Quality Oath',
      desc: 'Every single roll is manually checked for zero thread breaks and uniform zari shine.',
      bg: 'bg-emerald-100 text-emerald-700',
    },
    {
      icon: Star,
      title: 'Exclusive Archive',
      desc: 'Over 1,000+ signature lace patterns developed exclusively for boutiques and ethnic labels.',
      bg: 'bg-rose-100 text-rose-700',
    },
  ];

  const stats = [
    { number: '5+', label: 'Years Experience' },
    { number: '1,000+', label: 'Designs Created' },
    { number: '500+', label: 'Happy Clients' },
    { number: '100%', label: 'Quality Checked' },
  ];

  return (
    <>
      <Helmet>
        <title>About DM Lace Surat | Founder Mr. Kanaram &amp; Surat Lace Factory</title>
        <meta
          name="description"
          content="Learn about DM Lace Surat, founded in 2021 by Mr. Kanaram at GIDC Pandesara, Surat. Multi-head embroidery looms producing export-grade bridal laces &amp; jobwork."
        />
        <link rel="canonical" href="https://dm-lace.vercel.app/about" />
        <meta property="og:title" content="About DM Lace Surat | Our Story &amp; Factory Craftsmanship" />
        <meta property="og:url" content="https://dm-lace.vercel.app/about" />
      </Helmet>

      <div className="bg-gradient-to-b from-[#FFF3ED] via-[#FCE8F3] to-[#FFF6EA] text-[#231217] overflow-hidden">
        <section className="bg-gradient-to-br from-[#4A0D1D] via-[#340918] to-[#1F0B2E] text-white pt-28 pb-16 md:pt-36 md:pb-20 px-6">
          <div className="max-w-5xl mx-auto text-center">
            <span className="inline-block px-4 py-1.5 rounded-full bg-amber-400/20 border border-amber-300/40 text-amber-200 text-xs font-bold uppercase tracking-widest mb-5">
              Our Heritage Since 2021
            </span>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-5">
              Crafting <span className="font-serif italic text-gold-gradient">Couture Laces</span>
            </h1>
            <p className="text-rose-100/90 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
              We started in Surat with a clear goal: bring colourful boutique-grade embroidery precision and
              transparent wholesale pricing to every fashion house.
            </p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12">
              {stats.map((stat, i) => (
                <div
                  key={i}
                  className="rounded-2xl bg-white/10 border border-white/15 p-5 text-center backdrop-blur-sm"
                >
                  <p className="text-2xl md:text-3xl font-extrabold text-amber-300">{stat.number}</p>
                  <p className="text-xs text-rose-100 mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24 px-6">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-rose-700 mb-2">
                Our Story
              </p>
              <h2 className="text-3xl md:text-4xl font-bold text-[#231217] mb-5">
                Quality Over <span className="font-serif italic text-rose-700">Mass Shortcuts</span>
              </h2>
              <p className="text-[#5E454D] text-sm md:text-base leading-relaxed mb-4">
                In 5+ years, <strong className="text-[#231217]">DM Lace Surat</strong> has grown into a
                trusted manufacturing partner for bridal studios and apparel wholesalers across India.
              </p>
              <p className="text-[#5E454D] text-sm md:text-base leading-relaxed mb-7">
                Powered by computerized multi-head embroidery looms in GIDC Pandesara, we focus strictly
                on stitch density, zari brilliance, smooth scalloped edges, and color fastness.
              </p>

              <div className="grid grid-cols-2 gap-4 pt-5 border-t border-rose-200">
                <div className="atelier-card rounded-2xl p-4 flex items-center gap-3">
                  <Award className="text-rose-700" size={22} />
                  <div>
                    <p className="text-lg font-extrabold text-[#231217]">1,000+</p>
                    <p className="text-xs text-[#5E454D]">Original Patterns</p>
                  </div>
                </div>
                <div className="atelier-card rounded-2xl p-4 flex items-center gap-3">
                  <ShieldCheck className="text-emerald-700" size={22} />
                  <div>
                    <p className="text-lg font-extrabold text-[#231217]">100%</p>
                    <p className="text-xs text-[#5E454D]">Manual QC Inspection</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <div className="grid grid-cols-2 gap-3.5">
              <div className="space-y-3.5">
                <div className="rounded-3xl overflow-hidden border border-rose-200 shadow-md aspect-[4/5]">
                  <img src="/machine.jpg" alt="DM Lace Multi-Head Looms" className="w-full h-full object-cover" />
                </div>
                <div className="rounded-2xl overflow-hidden border border-amber-200 shadow-sm aspect-[4/3]">
                  <img src="/image2.jpg" alt="Zari Thread Detailing" className="w-full h-full object-cover" />
                </div>
              </div>
              <div className="space-y-3.5 pt-6">
                <div className="rounded-2xl overflow-hidden border border-emerald-200 shadow-sm aspect-[4/3]">
                  <img src="/image3.jpg" alt="Finished Lace Rolls" className="w-full h-full object-cover" />
                </div>
                <div className="rounded-3xl overflow-hidden border border-rose-200 shadow-md aspect-[4/5]">
                  <img src="/seq1.jpg" alt="Champagne Sequin Couture Lace Roll" className="w-full h-full object-cover" />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24 px-6 bg-gradient-to-r from-[#063A32] via-[#134E4A] to-[#1E1B4B] text-white">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 relative aspect-[3/4] overflow-hidden rounded-3xl border-2 border-amber-300/50 shadow-xl">
              <img src="/founder.jpeg" alt="Mr. Kanaram - Founder" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5">
                <span className="px-3 py-1 rounded-full bg-amber-400 text-[#2E0915] text-xs font-bold">
                  Founder &amp; Lead Designer
                </span>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-amber-300">
                The Visionary
              </p>
              <h2 className="text-3xl md:text-5xl font-bold">Mr. Kanaram</h2>
              <p className="text-emerald-200 font-serif italic text-lg">Founder, DM Lace Surat</p>

              <blockquote className="p-6 rounded-2xl bg-white/10 border-l-4 border-amber-400 text-white text-base leading-relaxed italic">
                &ldquo;When I founded DM Lace in 2021, I wanted every client—whether a boutique label or a
                large saree wholesaler—to feel their pattern is our highest priority. I personally review the
                embroidery punching of every new design before production.&rdquo;
              </blockquote>
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24 px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-rose-700">
                Our Standards
              </p>
              <h2 className="text-3xl md:text-4xl font-bold text-[#231217] mt-1.5">
                What Defines <span className="font-serif italic text-rose-700">Our Work</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {values.map((item, i) => (
                <div key={i} className="atelier-card rounded-3xl p-7 space-y-3">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${item.bg}`}>
                    <item.icon size={22} />
                  </div>
                  <h3 className="text-lg font-bold text-[#231217]">{item.title}</h3>
                  <p className="text-sm text-[#5E454D] leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>

            <div className="text-center mt-12">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-8 py-3.5 bg-gradient-to-r from-rose-700 to-amber-600 text-white font-bold text-sm rounded-full hover:brightness-110 transition-all shadow-lg"
              >
                <span>Start Your Custom Order</span>
                <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default About;
