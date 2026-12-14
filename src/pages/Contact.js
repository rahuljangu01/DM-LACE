import React, { useState } from 'react';
import { Send, MessageCircle, MapPin, Phone, Mail, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Helmet } from 'react-helmet-async';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', company: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const contactInfo = [
    { icon: Phone, label: "Call Us", value: "+91 99046 30621", sub: "Bulk Sales Enquiry", href: "tel:+919904630621", external: false },
    { icon: Mail, label: "Email", value: "sales@dmlacesurat.com", sub: "Official Correspondence", href: "mailto:sales@dmlacesurat.com", external: false },
    { icon: MapPin, label: "Factory", value: "GIDC Pandesara, Surat", sub: "Plot No. 124, Surat - 395021", href: "https://maps.google.com/?q=GIDC+Pandesara+Surat+395021", external: true }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    const message = `Name: ${formData.name}\nCompany: ${formData.company}\nMessage: ${formData.message}`;
    const waUrl = `https://wa.me/919904630621?text=${encodeURIComponent(message)}`;
    window.open(waUrl, '_blank');
    setSubmitted(true);
    setFormData({ name: '', company: '', message: '' });
  };

  return (
    <>
      <Helmet>
        <title>Contact DM Lace Surat | Factory Location & Bulk Enquiries</title>
        <meta name="description" content="Get in touch with DM Lace Surat for bulk orders and jobwork. Visit our factory in GIDC Pandesara or contact us directly." />
      </Helmet>

      <div className="text-white pt-24 md:pt-32 pb-20 selection:bg-[#D4AF37] selection:text-black font-sans overflow-hidden relative z-10">
        <div className="max-w-6xl mx-auto px-6">
          <section className="mb-14 md:mb-18 text-center">
            <div className="flex items-center justify-center gap-3 mb-5">
              <div className="w-10 h-[1px] bg-[#D4AF37]" />
              <span className="text-[#E5C76B] text-xs font-bold uppercase tracking-[0.3em]">Get In Touch</span>
              <div className="w-10 h-[1px] bg-[#D4AF37]" />
            </div>

            <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tight mb-4 text-[#F8F5EE]">
              Contact <span className="text-gold-gradient italic font-serif">Us</span>
            </h1>

            <p className="text-gray-300 text-base max-w-xl mx-auto">
              Have a question or need a bulk quote? Reach our Surat manufacturing unit directly.
            </p>
          </section>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14">
            {/* Contact Info */}
            <div className="space-y-5">
              {contactInfo.map((item, i) => (
                <a
                  key={i}
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noreferrer" : undefined}
                  className="block p-6 bg-[#110F14] rounded-2xl border border-[#D4AF37]/20 hover:border-[#D4AF37] transition-all group shadow-lg"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-[#D4AF37]/15 rounded-xl flex items-center justify-center group-hover:bg-[#D4AF37]/25 transition-colors">
                      <item.icon className="text-[#E5C76B]" size={20} />
                    </div>
                    <div>
                      <p className="text-[#E5C76B] text-xs font-bold uppercase tracking-wider mb-1">{item.label}</p>
                      <p className="text-white text-lg font-bold">{item.value}</p>
                      <p className="text-gray-400 text-xs mt-1">{item.sub}</p>
                    </div>
                  </div>
                </a>
              ))}

              <a
                href="https://wa.me/919904630621"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-3 bg-green-600/15 border border-green-500/45 text-green-400 py-4 rounded-2xl font-bold text-sm uppercase tracking-wider hover:bg-green-600 hover:text-white transition-all duration-300"
              >
                <MessageCircle size={20} />
                Chat on WhatsApp
                <ArrowRight className="w-4 h-4" />
              </a>

              <div className="p-6 bg-[#110F14] rounded-2xl border border-white/10">
                <p className="text-[#E5C76B] text-xs font-bold uppercase tracking-wider mb-2">Factory Address</p>
                <p className="text-gray-300 text-sm leading-relaxed">
                  Plot No. 124, GIDC Industrial Estate,<br />
                  Pandesara, Surat - 395021<br />
                  <span className="text-[#D4AF37] font-semibold">Gujarat, India</span>
                </p>
              </div>
            </div>

            {/* Enquiry Form */}
            <div className="bg-[#110F14] p-8 md:p-10 rounded-2xl border border-[#D4AF37]/25 shadow-2xl">
              <h2 className="text-2xl font-black uppercase tracking-tight mb-7 text-white">
                Send <span className="text-gold-gradient">Enquiry</span>
              </h2>

              {submitted && (
                <div className="mb-6 p-4 rounded-xl bg-green-500/15 border border-green-500/40 text-green-300 text-xs font-semibold flex items-center gap-2">
                  <CheckCircle2 size={16} />
                  <span>Enquiry prepared in WhatsApp! Our team will respond shortly.</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-5">
                  <div className="border-b border-white/15 focus-within:border-[#D4AF37] transition-all pb-3">
                    <label className="text-[11px] uppercase tracking-wider text-gray-300 block mb-2 font-bold">Your Name</label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="bg-transparent w-full outline-none text-white placeholder:text-gray-500"
                      placeholder="Enter your name"
                      required
                    />
                  </div>

                  <div className="border-b border-white/15 focus-within:border-[#D4AF37] transition-all pb-3">
                    <label className="text-[11px] uppercase tracking-wider text-gray-300 block mb-2 font-bold">Company / Brand</label>
                    <input
                      type="text"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      className="bg-transparent w-full outline-none text-white placeholder:text-gray-500"
                      placeholder="Your brand name"
                    />
                  </div>

                  <div className="border-b border-white/15 focus-within:border-[#D4AF37] transition-all pb-3">
                    <label className="text-[11px] uppercase tracking-wider text-gray-300 block mb-2 font-bold">Message</label>
                    <textarea
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      rows={3}
                      className="bg-transparent w-full outline-none text-white placeholder:text-gray-500 resize-none"
                      placeholder="Tell us about your requirements..."
                      required
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-3 bg-gradient-to-r from-[#D4AF37] to-[#E5C76B] text-black font-bold text-sm uppercase tracking-widest py-4 rounded-full hover:opacity-90 transition-all shadow-lg"
                >
                  <Send className="w-4 h-4" />
                  Submit Enquiry
                </button>
              </form>
            </div>
          </div>

          <div className="mt-16 pt-10 border-t border-white/10 text-center">
            <p className="text-gray-400 text-sm">Based in Surat, Gujarat • Shipping All Over India</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Contact;
