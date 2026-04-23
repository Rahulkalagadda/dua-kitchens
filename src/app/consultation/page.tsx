"use client";

import { motion } from "framer-motion";
import { useState } from "react";

export default function ConsultationPage() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    phone: "",
    projectType: "Residence",
    message: ""
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate submission
    setTimeout(() => {
      setSubmitted(true);
    }, 1000);
  };

  return (
    <main className="bg-[#121212] min-h-screen pt-32 pb-20">
      <div className="max-w-[1440px] mx-auto px-12 grid grid-cols-1 md:grid-cols-2 gap-16">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="font-label-sm text-[#C8A24A] text-[10px] uppercase tracking-[0.3em] font-bold block mb-4">START YOUR LEGACY</span>
          <h1 className="font-headline-xl text-white text-5xl md:text-7xl mb-8 leading-[1.1]">
            Request a <br />
            <span className="italic text-[#C8A24A]">Consultation.</span>
          </h1>
          <p className="font-body-md text-zinc-400 max-w-md leading-relaxed mb-12">
            Speak with our leading engineers and architectural designers about your upcoming project. We engineer bespoke culinary environments for premium residences globally.
          </p>
          
          <div className="space-y-6">
            <div className="flex flex-col">
              <span className="text-zinc-500 text-xs uppercase tracking-widest font-bold mb-1">Global Headquarters</span>
              <span className="text-white text-lg">Via della Spiga, Milan</span>
            </div>
            <div className="flex flex-col">
              <span className="text-zinc-500 text-xs uppercase tracking-widest font-bold mb-1">Direct Line</span>
              <span className="text-[#C8A24A] text-lg">+91 8520938870</span>
            </div>
            <div className="flex flex-col">
              <span className="text-zinc-500 text-xs uppercase tracking-widest font-bold mb-1">Email inquiries</span>
              <span className="text-white text-lg">concierge@duakitchens.com</span>
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="bg-[#1A1A1A] border border-white/5 p-10"
        >
          {submitted ? (
            <div className="flex flex-col items-center justify-center h-full text-center py-20">
              <div className="w-16 h-16 rounded-full bg-[#C8A24A]/20 flex items-center justify-center mb-6">
                <span className="material-symbols-outlined text-[#C8A24A] text-3xl">done</span>
              </div>
              <h3 className="text-2xl text-white font-headline-md mb-2">Request Received</h3>
              <p className="text-zinc-400 font-body-md max-w-sm">A senior design consultant will review your specifications and contact you shortly.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] text-zinc-400 uppercase tracking-widest font-bold">Full Name</label>
                  <input required type="text" className="bg-[#121212] border border-white/10 px-4 py-3 text-white focus:outline-none focus:border-[#C8A24A] transition-colors" />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] text-zinc-400 uppercase tracking-widest font-bold">Email Address</label>
                  <input required type="email" className="bg-[#121212] border border-white/10 px-4 py-3 text-white focus:outline-none focus:border-[#C8A24A] transition-colors" />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] text-zinc-400 uppercase tracking-widest font-bold">Contact Number</label>
                  <input type="tel" className="bg-[#121212] border border-white/10 px-4 py-3 text-white focus:outline-none focus:border-[#C8A24A] transition-colors" />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] text-zinc-400 uppercase tracking-widest font-bold">Project Scale</label>
                  <select className="bg-[#121212] border border-white/10 px-4 py-3 text-white focus:outline-none focus:border-[#C8A24A] transition-colors appearance-none">
                    <option>Private Residence</option>
                    <option>Luxury Estate</option>
                    <option>Commercial Restaurant</option>
                  </select>
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-[10px] text-zinc-400 uppercase tracking-widest font-bold">Project Details</label>
                <textarea required rows={4} className="bg-[#121212] border border-white/10 px-4 py-3 text-white focus:outline-none focus:border-[#C8A24A] transition-colors resize-none"></textarea>
              </div>
              <button type="submit" className="bg-[#C8A24A] text-black w-full py-4 font-bold text-xs uppercase tracking-widest mt-4 hover:bg-white transition-colors">
                Submit Specifications
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </main>
  );
}
