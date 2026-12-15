import React, { useState } from 'react';
import { Send, MessageCircle, MapPin, Phone, Mail, ArrowRight, CheckCircle2, Clock } from 'lucide-react';
import { Helmet } from 'react-helmet-async';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    category: 'Bridal Zari Borders',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const contactInfo = [
    {
      icon: Phone,
      label: 'Call Directly',
      value: '+91 99046 30621',
      sub: 'Studio & Factory Desk',
      href: 'tel:+919904630621',
      iconClass: 'bg-rose-100 text-rose-700',
    },
    {
      icon: Mail,
      label: 'Official Email',
      value: 'sales@dmlacesurat.com',
      sub: 'Catalogs & Business Correspondence',
      href: 'mailto:sales@dmlacesurat.com',
      iconClass: 'bg-amber-100 text-amber-700',
    },
    {
      icon: MapPin,
      label: 'Factory Location',
      value: 'GIDC Pandesara, Surat',
      sub: 'Plot No. 124, Surat - 395021, Gujarat',
      href: 'https://maps.google.com/?q=GIDC+Pandesara+Surat+395021',
      external: true,
      iconClass: 'bg-emerald-100 text-emerald-700',
    },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    const message = `Name: ${formData.name}\nBrand / City: ${formData.company || 'N/A'}\nCategory: ${formData.category}\nMessage: ${formData.message}`;
    const waUrl = `https://wa.me/919904630621?text=${encodeURIComponent(message)}`;
    window.open(waUrl, '_blank');
    setSubmitted(true);
    setFormData({
      name: '',
      company: '',
      category: 'Bridal Zari Borders',
      message: '',
    });
  };

  return (
    <>
      <Helmet>
        <title>Contact DM Lace Surat | Pandesara Factory Address &amp; Studio Enquiry</title>
        <meta
          name="description"
          content="Contact DM Lace Surat at Plot No. 124, GIDC Industrial Estate, Pandesara, Surat or call +91 99046 30621 for bridal zari, cotton schiffli, gota patti &amp; custom lace work."
        />
        <link rel="canonical" href="https://dm-lace.vercel.app/contact" />
        <meta property="og:title" content="Contact DM Lace Surat | Factory &amp; Studio" />
        <meta property="og:url" content="https://dm-lace.vercel.app/contact" />
      </Helmet>

      <div className="bg-gradient-to-br from-[#FFF3ED] via-[#FCE8F3] to-[#ECFDF5] min-h-screen pt-28 md:pt-32 pb-20 px-4 md:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-rose-700 mb-2">
              Surat Factory Desk
            </p>
            <h1 className="text-3xl sm:text-5xl font-bold text-[#231217]">
              Get in <span className="font-serif italic text-rose-700">Touch</span>
            </h1>
            <p className="text-sm sm:text-base text-[#5E454D] mt-2.5">
              Connect with our Surat studio for custom embroidery design work or catalog details.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-4">
              {contactInfo.map((item, i) => (
                <a
                  key={i}
                  href={item.href}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noreferrer' : undefined}
                  className="block atelier-card rounded-2xl p-5 hover:border-rose-400 transition-all group"
                >
                  <div className="flex items-start gap-4">
                    <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${item.iconClass}`}>
                      <item.icon size={19} />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-rose-700">
                        {item.label}
                      </p>
                      <p className="text-base font-bold text-[#231217] mt-0.5">{item.value}</p>
                      <p className="text-xs text-[#5E454D] mt-0.5">{item.sub}</p>
                    </div>
                  </div>
                </a>
              ))}

              <div className="atelier-card rounded-2xl p-5 flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-fuchsia-100 text-fuchsia-700 flex items-center justify-center shrink-0">
                  <Clock size={19} />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-fuchsia-700">Factory Timings</p>
                  <p className="text-sm font-bold text-[#231217] mt-0.5">Mon – Sat: 9:30 AM – 8:00 PM</p>
                  <p className="text-xs text-[#5E454D] mt-0.5">Pandesara GIDC, Surat</p>
                </div>
              </div>

              <a
                href="https://wa.me/919904630621"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2.5 bg-emerald-600 hover:bg-emerald-700 text-white py-4 px-6 rounded-2xl font-bold text-sm shadow-md transition-all"
              >
                <MessageCircle size={18} />
                <span>Chat Directly on WhatsApp</span>
                <ArrowRight size={16} />
              </a>
            </div>

            <div className="lg:col-span-7 atelier-card rounded-3xl p-6 sm:p-10">
              <h2 className="text-2xl font-bold text-[#231217] mb-1">
                Send a <span className="font-serif italic text-rose-700">Message</span>
              </h2>
              <p className="text-xs text-[#5E454D] mb-6">
                Write to us below and we will connect you straight with our Surat team on WhatsApp.
              </p>

              {submitted && (
                <div className="mb-6 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold flex items-center gap-2">
                  <CheckCircle2 size={16} />
                  <span>Message opened in WhatsApp! Our Surat team will reply shortly.</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#231217] mb-1.5">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Enter your name"
                      className="w-full bg-rose-50/50 border border-rose-200 focus:border-rose-600 rounded-xl px-4 py-3 text-sm text-[#231217] outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#231217] mb-1.5">
                      Company / City
                    </label>
                    <input
                      type="text"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      placeholder="Boutique or city name"
                      className="w-full bg-rose-50/50 border border-rose-200 focus:border-rose-600 rounded-xl px-4 py-3 text-sm text-[#231217] outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#231217] mb-1.5">
                    Lace Interest
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full bg-rose-50/50 border border-rose-200 focus:border-rose-600 rounded-xl px-4 py-3 text-sm text-[#231217] outline-none"
                  >
                    <option value="Bridal Zari Borders">Bridal Zari Borders</option>
                    <option value="Cotton Schiffli Lace">Cotton Schiffli Lace</option>
                    <option value="Sequence & Shimmer Trims">Sequence &amp; Shimmer Trims</option>
                    <option value="Gota Patti">Gota Patti</option>
                    <option value="Custom Embroidery Work">Custom Embroidery Work</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#231217] mb-1.5">
                    Message
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Mention design codes or details you are interested in..."
                    className="w-full bg-rose-50/50 border border-rose-200 focus:border-rose-600 rounded-xl px-4 py-3 text-sm text-[#231217] outline-none resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2.5 bg-gradient-to-r from-rose-700 via-pink-700 to-amber-600 text-white font-bold text-sm py-3.5 rounded-full hover:brightness-110 transition-all shadow-md"
                >
                  <Send size={16} />
                  <span>Send Message via WhatsApp</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Contact;
