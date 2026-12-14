import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';

const BrandingBadge = () => {
  return (
    <motion.a
      href="https://github.com/rahuljangu01/Portfolio"
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.05 }}
      className="fixed bottom-4 right-4 z-40 hidden sm:flex items-center gap-2.5 bg-[#111111]/90 border border-white/15 px-3.5 py-2 rounded-full shadow-2xl backdrop-blur-md group transition-all"
    >
      <div className="w-6 h-6 rounded-full bg-zinc-800 flex items-center justify-center border border-white/10 overflow-hidden">
        <span className="text-[9px] font-black text-[#C5A059] uppercase tracking-tighter">RJ</span>
      </div>

      <div className="flex items-center gap-1.5">
        <span className="text-gray-300 text-[11px] font-medium whitespace-nowrap">Built by</span>
        <span className="text-white text-[11px] font-bold group-hover:text-[#D7B56D] transition-colors whitespace-nowrap">
          Rahul Jangu
        </span>
        <ExternalLink size={11} className="text-gray-400 group-hover:text-white transition-colors" />
      </div>
    </motion.a>
  );
};

export default BrandingBadge;
