"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";

export default function SSeriesWokRange() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  
  const yImage = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);

  return (
    <main className="bg-surface">
      {/* Hero Section */}
      <section ref={heroRef} className="relative h-screen flex items-center justify-center overflow-hidden">
        <motion.div style={{ y: yImage }} className="absolute inset-0 z-0">
          <motion.img
            initial={{ scale: 1.1, filter: "brightness(0)" }}
            animate={{ scale: 1, filter: "brightness(0.5)" }}
            transition={{ duration: 2, ease: "easeOut" }}
            className="w-full h-full object-cover"
            alt="Close up of a professional industrial kitchen wok range with intense blue gas flames"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAY1UDObD9FQB7-hWCP36RIq6rTw1ZfNKbaJ_VQMbH6WefvTtnlLXS6HkpZoVe2ggsj31eof8LbHk_fxicCTrs0PtBfRa4ZNBChjTi3pg-tD-hqF0ehuISxJJ0Hjcn8oV6w5c8YdcBrPLTXKtGtjp3MT8IFfcEgNup2CCW8o6SRMxbVjXaU8PBVFkNlZpZlqB23kw8W83A59M3lHkchD7ID5h0XItwMaGRxPzDe2qR5brWgdQxafDXXwd7gFLXEbhd_V76OTQvUnlQ_"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-surface/40 to-surface"></div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="relative z-10 text-center px-6 pt-24"
        >
          <span className="font-label-sm text-primary uppercase tracking-[0.4em] mb-6 block">Engineering Culinary Excellence</span>
          <h1 className="font-headline-xl text-on-surface mb-4">STEEL &amp; SOUL</h1>
          <h2 className="font-headline-md text-on-surface-variant mb-12 italic opacity-80">S-Series Wok Range</h2>
          <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
            <Link href="/consultation" className="bg-[#C8A24A] text-[#121212] px-10 py-4 font-label-sm uppercase tracking-widest hover:bg-white hover:text-black transition-colors font-bold group inline-block text-center">
              Request Technical Quote
            </Link>
            <Link href="/catalog" className="border border-[#C8A24A] text-[#C8A24A] px-10 py-4 font-label-sm uppercase tracking-widest glass-panel hover:bg-[#C8A24A]/10 transition-all font-bold inline-block text-center">
              Download CAD Specs
            </Link>
          </div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <div className="w-[1px] h-16 bg-gradient-to-b from-primary to-transparent relative overflow-hidden">
            <motion.div 
              animate={{ y: [0, 64] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
              className="absolute top-0 left-0 w-full h-1/2 bg-white"
            />
          </div>
        </motion.div>
      </section>

      {/* Interactive Engineering Section */}
      <section className="py-[120px] bg-surface-container-lowest overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-4"
            >
              <h2 className="font-headline-lg mb-8">
                Precision <br />
                <span className="text-primary italic">Architecture</span>
              </h2>
              <p className="font-body-lg text-on-surface-variant mb-12 max-w-md">
                The S-Series is not just equipment; it is a thermal engine. Built with surgical grade 304L stainless steel, every weld and joint is calculated for extreme heat cycles.
              </p>
              <div className="space-y-8">
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="border-l-2 border-primary pl-6 hover:border-white transition-colors"
                >
                  <h4 className="font-label-sm uppercase text-primary mb-2">Thermal Isolation</h4>
                  <p className="text-on-surface-variant text-sm">Maintains external surface temperature below 45°C even at peak BTU output.</p>
                </motion.div>
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                  className="border-l-2 border-outline/30 pl-6 hover:border-primary transition-colors"
                >
                  <h4 className="font-label-sm uppercase text-on-surface mb-2">Zero-Flex Deck</h4>
                  <p className="text-on-surface-variant text-sm">Reinforced 12-gauge top plate engineered to support extreme heavy-duty cookware.</p>
                </motion.div>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1 }}
              className="lg:col-span-8 relative"
            >
              <div className="glass-panel rounded-xl overflow-hidden shadow-2xl relative group">
                <motion.img
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.6 }}
                  className="w-full h-auto object-cover opacity-90"
                  alt="Studio shot of a minimalist industrial wok range unit in dark steel finish"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBEBtBcTMXW9z31FBnjPP0WuJO8yAFKh8ccTIoRqoy1UpxjOaUcVf3HTZxxWR2yBXqMyqXmERqb724RXZUcMIrvaUpHWOP_s31bFt--719HBtCzqlb95FAqS1o-mlwbo6EkpoSXqwSvSNaWo0bNCsvaXr8hLwinpF-SwLprIGFNEWoNvidLoma9UYXpvNapiY4VodbLQN0SLeRubz4HmM05t4BdpXVqrRnjXGdXkCJstfpN0XZy52QoaWkBEcPqcGCuJ1MF-8GjmffT"
                />
                {/* Hotspots */}
                <div className="absolute top-[20%] left-[45%] group/hotspot cursor-pointer z-20">
                  <div className="w-6 h-6 bg-primary rounded-full pulse-gold absolute -inset-0"></div>
                  <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center relative z-10 transition-transform group-hover/hotspot:scale-125">
                    <span className="w-2 h-2 bg-on-primary rounded-full"></span>
                  </div>
                  <div className="absolute left-10 top-0 w-64 glass-panel backdrop-blur-xl border border-white/10 p-4 opacity-0 group-hover/hotspot:opacity-100 transition-all duration-500 translate-x-4 group-hover/hotspot:translate-x-0 pointer-events-none">
                    <h5 className="text-primary font-label-sm uppercase mb-1">Vortex Burner Technology</h5>
                    <p className="text-[10px] leading-relaxed text-on-surface-variant">Patented 160k BTU concentric gas delivery system with oxygen-rich induction mix.</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Design Details Gallery */}
      <section className="py-[120px] bg-surface-container-lowest">
        <div className="max-w-[1440px] mx-auto px-12">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="font-headline-lg mb-16 text-center"
          >
            Micro-Engineering <span className="text-primary italic">Gallery</span>
          </motion.h2>
          
          <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-6 h-auto md:h-[800px]">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="md:col-span-2 md:row-span-2 relative group overflow-hidden glass-panel aspect-square md:aspect-auto"
            >
              <img
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                alt="Macro photo of a solid brass gas control knob"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAvfU5LXXKoOXiGW2aBjCPnVYtb5pFp7C2lB-rr2Ca8Z4m1VxOF_fT13ZJX1SLmCC-XPWogQchiR3D3eAJvuWclvoq_tb4RAUT20Vtb0jde3_R29s1N-dAvLBbswCoay2lqyWz22Tx4HmwcOse_J-Iix6jBRg70CNXNMbtkSpWUK-V7JajGC6ZRVIXCLnIUsfodLoBQDT7BeCAOHrLQxoOlDFMk6cvqPgEUOrHEuZNLlDKplbaK8iKVSWzDhlnGpFmm0loarIFamBK5"
              />
              <div className="absolute bottom-0 left-0 right-0 p-10 bg-gradient-to-t from-surface to-transparent translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <span className="font-label-sm text-primary uppercase tracking-[0.2em]">Precision Control</span>
                <p className="text-sm text-on-surface-variant mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">Solid brass knurled dials with micro-adjustment gears.</p>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="md:col-span-1 md:row-span-1 relative group overflow-hidden glass-panel aspect-square md:aspect-auto"
            >
              <img
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                alt="Close up of a perfect TIG weld bead on dark stainless steel"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAVJp_fnv3vgcBZmO2YMNRBEgbg07YHYBJ2bC9CsliVYR3ZTglGbk_y9NAHFF06jYub0QpcgaPFJ3qh9lwKBuh2Ii4pfxKsD-kIkxxG1TBsMxHri2CK9pHo49nTna26o7h8tmeRvO7KWsP3BTBTKNK-T9Tc4bQd5DpiIMKH5_JKYujdUhDbaWe6pBMLmdDafuuy4IN3rSXEcvMP4eI0aoF-NKTW9Qc8tVj0lJBd1V3X4QO3pWEL87ftYpfZJmzBW5MXFXC3inns1jkx"
              />
              <div className="absolute inset-0 bg-primary/20 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center">
                <span className="font-label-sm text-on-primary bg-primary px-4 py-2 uppercase tracking-widest font-bold translate-y-4 group-hover:translate-y-0 transition-transform duration-500">TIG Welded Joints</span>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="md:col-span-1 md:row-span-2 relative group overflow-hidden glass-panel aspect-[4/5] md:aspect-auto"
            >
              <img
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                alt="Vertical shot of modular sliding storage compartments"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAZvrUPdyeMaa4KRW5HztyJq16nU2KByIQc_Smo0v1GH0EATtegQvLa_fvtKV8IyHYz4HV95mvNom-ZEt4ysfn7mypxWa-zV1e6FxUG0MrlidpkpQT50T_xBezbToS0DRbInIOhZH9OasshUePUmKQs1-L8N5Pm8vNsAGyrKHOLm3imBWCjYIZM_u0GJ7csc_1dsRppP-v5zLOYLMnaqZAWUQdaew6OsoB5UWKBqpRW5IuK1EsGCCyc5KMZwZuJYnK3bk2WD6r8DEul"
              />
              <div className="absolute top-8 left-8 bg-black/40 p-4 rounded-full backdrop-blur-md group-hover:bg-primary transition-colors duration-500">
                <span className="material-symbols-outlined text-primary group-hover:text-black transition-colors text-3xl">inventory_2</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  );
}
