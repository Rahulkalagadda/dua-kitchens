"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll when overlays are open
  useEffect(() => {
    if (isSearchOpen || isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [isSearchOpen, isMenuOpen]);

  return (
    <>
      <motion.nav 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 w-full z-[60] transition-all duration-500 ${
          scrolled || isMenuOpen
            ? "bg-[#121212]/90 backdrop-blur-2xl border-b border-white/10 shadow-2xl h-20" 
            : "bg-transparent border-b border-transparent h-28"
        }`}
      >
        <div className="flex justify-between items-center max-w-[1440px] mx-auto px-6 md:px-12 h-full">
          <div className="text-xl md:text-2xl font-bold tracking-[0.2em] text-[#C8A24A] font-headline-md uppercase z-20">
            <Link href="/" onClick={() => setIsMenuOpen(false)}>DUA KITCHENS</Link>
          </div>
          
          <div className="hidden md:flex items-center space-x-12 z-20">
            <Link href="/atelier" className="font-headline-md text-sm tracking-widest uppercase text-zinc-400 hover:text-[#C8A24A] transition-all duration-500 relative group">
              Atelier
              <span className="absolute -bottom-2 left-0 w-0 h-[1px] bg-[#C8A24A] transition-all duration-300 group-hover:w-full"></span>
            </Link>
            <Link href="/products/s-series-wok-range" className="font-headline-md text-sm tracking-widest uppercase text-zinc-400 hover:text-[#C8A24A] transition-all duration-500 relative group">
              Systems
              <span className="absolute -bottom-2 left-0 w-0 h-[1px] bg-[#C8A24A] transition-all duration-300 group-hover:w-full"></span>
            </Link>
            <Link href="/process" className="font-headline-md text-sm tracking-widest uppercase text-zinc-400 hover:text-[#C8A24A] transition-all duration-500 relative group">
              Process
              <span className="absolute -bottom-2 left-0 w-0 h-[1px] bg-[#C8A24A] transition-all duration-300 group-hover:w-full"></span>
            </Link>
            <Link href="/why-dua" className="font-headline-md text-sm tracking-widest uppercase text-zinc-400 hover:text-[#C8A24A] transition-all duration-500 relative group">
              Why Dua
              <span className="absolute -bottom-2 left-0 w-0 h-[1px] bg-[#C8A24A] transition-all duration-300 group-hover:w-full"></span>
            </Link>
          </div>
          
          <div className="flex items-center space-x-6 md:space-x-8 z-20">
            <button 
              onClick={() => setIsSearchOpen(true)}
              className="material-symbols-outlined text-[#C8A24A] cursor-pointer hover:scale-110 transition-transform"
            >
              search
            </button>
            <Link href="/consultation" className="hidden md:flex bg-[#C8A24A] text-[#121212] px-8 py-3 font-label-sm uppercase tracking-widest transition-all hover:bg-white hover:text-black active:scale-95 duration-300 font-bold overflow-hidden relative group items-center justify-center">
              <span className="relative z-10">Consultation</span>
              <span className="absolute inset-0 bg-white scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-500 ease-out z-0"></span>
            </Link>
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="material-symbols-outlined text-[#C8A24A] cursor-pointer md:hidden transition-transform"
            >
              {isMenuOpen ? "close" : "menu"}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Search Overlay */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] bg-[#121212]/95 backdrop-blur-3xl flex items-center justify-center px-6"
          >
            <button 
              className="absolute top-8 right-8 text-zinc-400 hover:text-white transition-colors"
              onClick={() => setIsSearchOpen(false)}
            >
              <span className="material-symbols-outlined text-4xl">close</span>
            </button>
            <div className="w-full max-w-3xl">
              <span className="text-[#C8A24A] font-label-sm uppercase tracking-[0.3em] font-bold block mb-4 text-center">SEARCH ARCHIVE</span>
              <div className="relative">
                <input 
                  type="text" 
                  autoFocus
                  placeholder="What are you looking for?" 
                  className="w-full bg-transparent border-b-2 border-white/20 text-white text-3xl md:text-5xl font-headline-md py-6 px-4 focus:outline-none focus:border-[#C8A24A] transition-colors placeholder:text-zinc-700"
                />
                <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-4xl text-zinc-600">search</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: "-100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "-100%" }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[50] bg-[#121212] flex flex-col pt-32 px-12 md:hidden"
          >
            <div className="flex flex-col space-y-8 mt-12">
              <Link href="/atelier" onClick={() => setIsMenuOpen(false)} className="font-headline-xl text-4xl text-white hover:text-[#C8A24A] transition-colors">Atelier</Link>
              <Link href="/products/s-series-wok-range" onClick={() => setIsMenuOpen(false)} className="font-headline-xl text-4xl text-white hover:text-[#C8A24A] transition-colors">Systems</Link>
              <Link href="/process" onClick={() => setIsMenuOpen(false)} className="font-headline-xl text-4xl text-white hover:text-[#C8A24A] transition-colors">Process</Link>
              <Link href="/why-dua" onClick={() => setIsMenuOpen(false)} className="font-headline-xl text-4xl text-white hover:text-[#C8A24A] transition-colors">Why Dua</Link>
              <div className="pt-8 mt-8 border-t border-white/10">
                <Link href="/consultation" onClick={() => setIsMenuOpen(false)} className="font-headline-xl text-2xl text-[#C8A24A] hover:text-white transition-colors">Request Consultation</Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
