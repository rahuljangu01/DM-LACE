import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, MessageCircle } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[#181311] text-stone-200 pt-14 pb-10 border-t border-[#C5A059]/25">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/10">
          {/* Brand */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <img src="/logo.png" alt="DM Lace Surat" className="h-12 w-auto" />
              <div>
                <h3 className="text-white text-base font-bold">DM Lace Surat</h3>
                <p className="text-[#D4AF37] text-xs font-medium">Lace &amp; Embroidery Manufacturer</p>
              </div>
            </div>
            <p className="text-stone-400 text-sm leading-relaxed max-w-sm">
              Crafting bridal Zari borders, Cotton Schiffli trims, Gota Patti, and custom wholesale lace rolls since 2021.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-white text-xs font-bold uppercase tracking-widest">Explore</h4>
            <ul className="space-y-2 text-sm text-stone-300">
              <li><Link to="/" className="hover:text-[#D4AF37] transition-colors">Home</Link></li>
              <li><Link to="/designs" className="hover:text-[#D4AF37] transition-colors">Design Catalog</Link></li>
              <li><Link to="/about" className="hover:text-[#D4AF37] transition-colors">About &amp; Craft</Link></li>
              <li><Link to="/contact" className="hover:text-[#D4AF37] transition-colors">Contact &amp; Bulk Quote</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-white text-xs font-bold uppercase tracking-widest">Factory &amp; Sales</h4>
            <div className="space-y-2.5 text-sm text-stone-300">
              <a href="tel:+919904630621" className="flex items-center gap-2.5 hover:text-[#D4AF37] transition-colors">
                <Phone size={15} className="text-[#D4AF37]" /> +91 99046 30621
              </a>
              <a href="mailto:sales@dmlacesurat.com" className="flex items-center gap-2.5 hover:text-[#D4AF37] transition-colors">
                <Mail size={15} className="text-[#D4AF37]" /> sales@dmlacesurat.com
              </a>
              <p className="flex items-start gap-2.5 text-stone-400">
                <MapPin size={15} className="text-[#D4AF37] shrink-0 mt-0.5" />
                <span>Plot No. 124, GIDC Industrial Estate, Pandesara, Surat - 395021</span>
              </p>
              <a
                href="https://wa.me/919904630621"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 mt-2 px-4 py-2 rounded-full bg-emerald-600/20 border border-emerald-500/40 text-emerald-300 hover:bg-emerald-600 hover:text-white text-xs font-semibold transition-all"
              >
                <MessageCircle size={14} /> Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-stone-400">
          <p>© 2021–2026 DM Lace Surat. All rights reserved.</p>
          <p>Pandesara, Surat • Gujarat, India</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
