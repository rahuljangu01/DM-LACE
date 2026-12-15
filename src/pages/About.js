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
    },
    {
      icon: ShieldCheck,
      title: 'Strict Quality Oath',
      desc: 'Every single roll is manually checked for zero thread breaks and uniform zari shine.',
    },
    {
      icon: Star,
      title: 'Exclusive Archive',
      desc: 'Over 1,000+ signature lace patterns developed exclusively for boutiques and ethnic labels.',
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
        <title>About DM Lace Surat | Our Legacy &amp; Craftsmanship</title>
        <meta
          name="description"
          content="Discover the journey of DM Lace Surat. Established in 2021 by Mr. Kanaram, we focus on high-quality jobwork and boutique-style lace manufacturing in Surat."
        />
      </Helmet>

      <div className="bg-[#FAF7F2] text-[#181311] overflow-hidden">
        {/* Hero Band */}
        <section className="bg-[#181311] text-white pt-28 pb-16 md:pt-36 md:pb-20 px-6">
          <div className="max-w-5xl mx-auto text-center">
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/30 text-[#E5C76B] text-xs font-bold uppercase tracking-widest mb-5">
              Our Heritage Since 2021
            </span>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-5">
              Crafting <span className="font-serif italic text-gold-gradient">Couture Laces</span>
            </h1>
            <p className="text-stone-300 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
              We started in Surat with a clear goal: deliver boutique-grade embroidery precision and
              transparent wholesale pricing for every fashion label.
            </p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12">
              {stats.map((stat, i) => (
                <div
                  key={i}
                  className="rounded-2xl bg-white/5 border border-white/10 p-5 text-center"
                >
                  <p className="text-2xl md:text-3xl font-extrabold text-[#E5C76B]">{stat.number}</p>
                  <p className="text-xs text-stone-300 mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Manufacturing Story + 4-Image Studio Mosaic */}
        <section className="py-16 md:py-24 px-6">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#B68932] mb-2">
                Our Story
              </p>
              <h2 className="text-3xl md:text-4xl font-bold text-[#181311] mb-5">
                Quality Over <span className="font-serif italic text-[#B68932]">Mass Shortcuts</span>
              </h2>
              <p className="text-[#5E544C] text-sm md:text-base leading-relaxed mb-4">
                In 5+ years, <strong className="text-[#181311]">DM Lace Surat</strong> has grown into a
                trusted manufacturing partner for bridal studios and apparel wholesalers across India.
              </p>
              <p className="text-[#5E544C] text-sm md:text-base leading-relaxed mb-7">
                Powered by computerized multi-head embroidery looms in GIDC Pandesara, we focus strictly
                on stitch density, zari brilliance, smooth scalloped edges, and color fastness.
              </p>

              <div className="grid grid-cols-2 gap-4 pt-5 border-t border-[#E5DAC8]">
                <div className="atelier-card rounded-2xl p-4 flex items-center gap-3">
                  <Award className="text-[#B68932]" size={22} />
                  <div>
                    <p className="text-lg font-extrabold text-[#181311]">1,000+</p>
                    <p className="text-xs text-[#5E544C]">Original Patterns</p>
                  </div>
                </div>
                <div className="atelier-card rounded-2xl p-4 flex items-center gap-3">
                  <ShieldCheck className="text-[#B68932]" size={22} />
                  <div>
                    <p className="text-lg font-extrabold text-[#181311]">100%</p>
                    <p className="text-xs text-[#5E544C]">Manual QC Inspection</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* 4-Photo Factory & Craft Mosaic */}
            <div className="grid grid-cols-2 gap-3.5">
              <div className="space-y-3.5">
                <div className="rounded-3xl overflow-hidden border border-[#E5DAC8] shadow-md aspect-[4/5]">
                  <img src="/machine.jpg" alt="DM Lace Multi-Head Looms" className="w-full h-full object-cover" />
                </div>
                <div className="rounded-2xl overflow-hidden border border-[#E5DAC8] shadow-sm aspect-[4/3]">
                  <img src="/image2.jpg" alt="Zari Thread Detailing" className="w-full h-full object-cover" />
                </div>
              </div>
              <div className="space-y-3.5 pt-6">
                <div className="rounded-2xl overflow-hidden border border-[#E5DAC8] shadow-sm aspect-[4/3]">
                  <img src="/image3.jpg" alt="Finished Lace Rolls" className="w-full h-full object-cover" />
                </div>
                <div className="rounded-3xl overflow-hidden border border-[#E5DAC8] shadow-md aspect-[4/5]">
                  <img src="/image4.avif" alt="Boutique Trim Finish" className="w-full h-full object-cover" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Founder Section */}
        <section className="py-16 md:py-24 px-6 bg-white border-y border-[#E8DFD1]">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 relative aspect-[3/4] overflow-hidden rounded-3xl border border-[#E5DAC8] shadow-lg">
              <img src="/founder.jpeg" alt="Mr. Kanaram - Founder" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#181311]/80 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5">
                <span className="px-3 py-1 rounded-full bg-[#D4AF37] text-[#181311] text-xs font-bold">
                  Founder &amp; Lead Designer
                </span>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#B68932]">
                The Visionary
              </p>
              <h2 className="text-3xl md:text-5xl font-bold text-[#181311]">Mr. Kanaram</h2>
              <p className="text-[#5E544C] font-serif italic text-lg">
                Founder, DM Lace Surat
              </p>

              <blockquote className="p-6 rounded-2xl bg-[#FAF7F2] border-l-4 border-[#B68932] text-[#181311] text-base leading-relaxed italic">
                &ldquo;When I founded DM Lace in 2021, I wanted every client—whether a boutique label or a
                large saree wholesaler—to feel their pattern is our highest priority. I personally review the
                embroidery punching of every new design before production.&rdquo;
              </blockquote>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-16 md:py-24 px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#B68932]">
                Our Standards
              </p>
              <h2 className="text-3xl md:text-4xl font-bold text-[#181311] mt-1.5">
                What Defines <span className="font-serif italic text-[#B68932]">Our Work</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {values.map((item, i) => (
                <div key={i} className="atelier-card rounded-3xl p-7 space-y-3">
                  <div className="w-12 h-12 rounded-2xl bg-[#F3ECE1] text-[#B68932] flex items-center justify-center">
                    <item.icon size={22} />
                  </div>
                  <h3 className="text-lg font-bold text-[#181311]">{item.title}</h3>
                  <p className="text-sm text-[#5E544C] leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>

            <div className="text-center mt-12">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#181311] text-white font-bold text-sm rounded-full hover:bg-[#B68932] transition-colors"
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
