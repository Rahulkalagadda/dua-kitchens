"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function CatalogPage() {
  return (
    <main className="bg-[#121212] min-h-screen pt-32 pb-20 flex flex-col items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
        <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBEBtBcTMXW9z31FBnjPP0WuJO8yAFKh8ccTIoRqoy1UpxjOaUcVf3HTZxxWR2yBXqMyqXmERqb724RXZUcMIrvaUpHWOP_s31bFt--719HBtCzqlb95FAqS1o-mlwbo6EkpoSXqwSvSNaWo0bNCsvaXr8hLwinpF-SwLprIGFNEWoNvidLoma9UYXpvNapiY4VodbLQN0SLeRubz4HmM05t4BdpXVqrRnjXGdXkCJstfpN0XZy52QoaWkBEcPqcGCuJ1MF-8GjmffT" alt="Background" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-[#121212]/80 to-[#121212]"></div>
      </div>
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-2xl mx-auto px-6 text-center relative z-10"
      >
        <span className="font-label-sm text-[#C8A24A] text-[10px] uppercase tracking-[0.3em] font-bold block mb-6">ARCHIVE VOL. 1</span>
        <h1 className="font-headline-lg text-white text-4xl md:text-6xl mb-8">
          The Dua Kitchens <br />
          <span className="italic text-[#C8A24A]">Catalog.</span>
        </h1>
        <p className="font-body-md text-zinc-400 mb-12 text-lg">
          Explore our complete collection of high-performance architectural culinary systems, including full structural specifications, material tolerances, and integration options.
        </p>
        
        <div className="bg-[#1A1A1A] border border-white/5 p-12 glass-panel">
          <div className="w-20 h-20 bg-[#C8A24A]/10 rounded-full mx-auto flex items-center justify-center mb-8 border border-[#C8A24A]/20">
            <span className="material-symbols-outlined text-[#C8A24A] text-4xl">book</span>
          </div>
          <h3 className="text-white font-headline-md text-2xl mb-2">Digital Edition (2025)</h3>
          <p className="text-zinc-500 font-body-md text-sm mb-8">PDF Format • High Resolution • 45 MB</p>
          
          <button className="bg-[#C8A24A] text-black w-full px-8 py-4 font-bold text-xs uppercase tracking-widest hover:bg-white transition-colors flex items-center justify-center gap-3">
            <span className="material-symbols-outlined text-[16px]">download</span>
            Download Now
          </button>
        </div>
        
        <div className="mt-12">
          <Link href="/" className="text-zinc-500 hover:text-white uppercase tracking-widest text-[10px] font-bold transition-colors">
            Return to Homepage
          </Link>
        </div>
      </motion.div>
    </main>
  );
}
