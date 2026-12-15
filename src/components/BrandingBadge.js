import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';

const BrandingBadge = () => {
  return (
    <motion.a
      href="https://github.com/rahuljangu01/Portfolio"
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.04 }}
      className="fixed bottom-4 right-4 z-40 hidden sm:flex items-center gap-2.5 bg-[#181311]/95 border border-[#C5A059]/35 px-3.5 py-2 rounded-full shadow-lg backdrop-blur-md group transition-all"
    >
      <div className="w-6 h-6 rounded-full bg-[#C5A059]/20 flex items-center justify-center border border-[#C5A059]/40">
        <span className="text-[10px] font-bold text-[#E5C76B]">RJ</span>
      </div>

      <div className="flex items-center gap-1.5">
        <span className="text-stone-300 text-xs font-medium whitespace-nowrap">Built by</span>
        <span className="text-white text-xs font-bold group-hover:text-[#E5C76B] transition-colors whitespace-nowrap">
          Rahul Jangu
        </span>
        <ExternalLink size={12} className="text-stone-400 group-hover:text-white transition-colors" />
      </div>
    </motion.a>
  );
};

export default BrandingBadge;
