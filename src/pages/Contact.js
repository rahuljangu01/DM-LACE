import React, { useState } from 'react';
import { Send, MessageCircle, MapPin, Phone, Mail, ArrowRight, CheckCircle2, Clock } from 'lucide-react';
import { Helmet } from 'react-helmet-async';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    category: 'Bridal Zari Borders',
    quantity: '10–25 Rolls',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const contactInfo = [
    {
      icon: Phone,
      label: 'Call Directly',
      value: '+91 99046 30621',
      sub: 'Bulk Sales & Jobwork Desk',
      href: 'tel:+919904630621',
      external: false,
    },
    {
      icon: Mail,
      label: 'Official Email',
      value: 'sales@dmlacesurat.com',
      sub: 'Catalogs & Business Correspondence',
      href: 'mailto:sales@dmlacesurat.com',
      external: false,
    },
    {
      icon: MapPin,
      label: 'Factory Location',
      value: 'GIDC Pandesara, Surat',
      sub: 'Plot No. 124, Surat - 395021, Gujarat',
      href: 'https://maps.google.com/?q=GIDC+Pandesara+Surat+395021',
      external: true,
    },
  ];

  const quantityTiers = ['1–5 Sample Rolls', '10–25 Rolls', '25–100 Rolls', '100+ Wholesale Lot', 'Custom Jobwork'];

  const handleSubmit = (e) => {
    e.preventDefault();
    const message = `Name: ${formData.name}\nCompany: ${formData.company || 'N/A'}\nCategory: ${formData.category}\nQuantity: ${formData.quantity}\nMessage: ${formData.message}`;
    const waUrl = `https://wa.me/919904630621?text=${encodeURIComponent(message)}`;
    window.open(waUrl, '_blank');
    setSubmitted(true);
    setFormData({
      name: '',
      company: '',
      category: 'Bridal Zari Borders',
      quantity: '10–25 Rolls',
      message: '',
    });
  };

  return (
    <>
      <Helmet>
        <title>Contact DM Lace Surat | Factory Location &amp; Bulk Enquiries</title>
        <meta
          name="description"
          content="Get in touch with DM Lace Surat for bulk orders and jobwork. Visit our factory in GIDC Pandesara or contact us directly."
        />
      </Helmet>

      <div className="bg-[#FAF7F2] min-h-screen pt-28 md:pt-32 pb-20 px-4 md:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#B68932] mb-2">
              Factory Desk
            </p>
            <h1 className="text-3xl sm:text-5xl font-bold text-[#181311]">
              Get in <span className="font-serif italic text-[#B68932]">Touch</span>
            </h1>
            <p className="text-sm sm:text-base text-[#5E544C] mt-2.5">
              Need sample swatches, custom punching, or bulk wholesale pricing? Reach our Surat factory directly.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Info Cards */}
            <div className="lg:col-span-5 space-y-4">
              {contactInfo.map((item, i) => (
                <a
                  key={i}
                  href={item.href}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noreferrer' : undefined}
                  className="block atelier-card rounded-2xl p-5 hover:border-[#B68932] transition-all group"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-xl bg-[#F3ECE1] text-[#B68932] flex items-center justify-center shrink-0 group-hover:bg-[#181311] group-hover:text-white transition-colors">
                      <item.icon size={19} />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-[#B68932]">
                        {item.label}
                      </p>
                      <p className="text-base font-bold text-[#181311] mt-0.5">{item.value}</p>
                      <p className="text-xs text-[#5E544C] mt-0.5">{item.sub}</p>
                    </div>
                  </div>
                </a>
              ))}

              <div className="atelier-card rounded-2xl p-5 flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#F3ECE1] text-[#B68932] flex items-center justify-center shrink-0">
                  <Clock size={19} />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#B68932]">Factory Timings</p>
                  <p className="text-sm font-bold text-[#181311] mt-0.5">Mon – Sat: 9:30 AM – 8:00 PM</p>
                  <p className="text-xs text-[#5E544C] mt-0.5">Same-day dispatch for in-stock rolls</p>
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

            {/* Right Bulk Enquiry Form */}
            <div className="lg:col-span-7 atelier-card rounded-3xl p-6 sm:p-10">
              <h2 className="text-2xl font-bold text-[#181311] mb-1">
                Send a <span className="font-serif italic text-[#B68932]">Bulk Enquiry</span>
              </h2>
              <p className="text-xs text-[#5E544C] mb-6">
                Fill in your details below and we will open WhatsApp with your structured enquiry.
              </p>

              {submitted && (
                <div className="mb-6 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold flex items-center gap-2">
                  <CheckCircle2 size={16} />
                  <span>Enquiry prepared in WhatsApp! Our Surat team will reply shortly.</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#181311] mb-1.5">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Enter your name"
                      className="w-full bg-[#FAF7F2] border border-[#E5DAC8] focus:border-[#B68932] rounded-xl px-4 py-3 text-sm text-[#181311] outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#181311] mb-1.5">
                      Company / Boutique Name
                    </label>
                    <input
                      type="text"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      placeholder="Your brand name"
                      className="w-full bg-[#FAF7F2] border border-[#E5DAC8] focus:border-[#B68932] rounded-xl px-4 py-3 text-sm text-[#181311] outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#181311] mb-1.5">
                    Lace Category
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full bg-[#FAF7F2] border border-[#E5DAC8] focus:border-[#B68932] rounded-xl px-4 py-3 text-sm text-[#181311] outline-none"
                  >
                    <option value="Bridal Zari Borders">Bridal Zari Borders</option>
                    <option value="Cotton Schiffli Lace">Cotton Schiffli Lace</option>
                    <option value="Sequence & Shimmer Trims">Sequence &amp; Shimmer Trims</option>
                    <option value="Gota Patti">Gota Patti</option>
                    <option value="Custom Punching / Jobwork">Custom Punching / Jobwork</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#181311] mb-1.5">
                    Estimated Quantity
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {quantityTiers.map((tier) => (
                      <button
                        key={tier}
                        type="button"
                        onClick={() => setFormData({ ...formData, quantity: tier })}
                        className={`px-3.5 py-2 rounded-full text-xs font-semibold border transition-all ${
                          formData.quantity === tier
                            ? 'bg-[#181311] text-white border-[#181311]'
                            : 'bg-[#FAF7F2] text-[#5E544C] border-[#E5DAC8] hover:border-[#B68932]'
                        }`}
                      >
                        {tier}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#181311] mb-1.5">
                    Order Requirements / Message
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Mention design codes, dye colors, or shipping city..."
                    className="w-full bg-[#FAF7F2] border border-[#E5DAC8] focus:border-[#B68932] rounded-xl px-4 py-3 text-sm text-[#181311] outline-none resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2.5 bg-[#181311] hover:bg-[#B68932] text-white font-bold text-sm py-3.5 rounded-full transition-colors shadow-md"
                >
                  <Send size={16} />
                  <span>Send Enquiry via WhatsApp</span>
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
