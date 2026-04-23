"use client";

import { motion, Variants } from "framer-motion";
import Link from "next/link";

export default function Home() {
  const staggerContainer: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const fadeUp: Variants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  return (
    <main className="bg-[#121212]">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center pt-24 pb-12 overflow-hidden border-b border-white/5">
        <div className="absolute inset-0 z-0">
          <img
            className="w-full h-full object-cover brightness-[0.4]"
            alt="Dark mood professional kitchen"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuA08qu6ie_qHyIdCjbtV674fXH4j587kfUHUiLLFAHEvrHtjXVGiD0jlGZ4uSs0gvLqfMLB9mAzBdbBR1_o61fMhbGBSFu4ss3zTVc5yc_AYYNnZtTh5Th04Yno6Uz2EMTIjGts_5-7sYC45hfQFeeef0eMkXuIrQpsGavQfKkMDyP86fi7gq2jWrG2FxZm0iDUoZTm2suLHRfYdPOFuRB-UEQ8E-KhBJIEEgWUZavIDn7GXcGWcSYjN7gMlGaxGVDQvS8862P8jWzr"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-transparent to-transparent"></div>
        </div>
        
        <div className="max-w-[1440px] mx-auto px-12 relative z-10 w-full">
          <motion.div 
            initial="hidden"
            animate="show"
            variants={staggerContainer}
            className="max-w-3xl"
          >
            <motion.div variants={fadeUp} className="flex items-center gap-4 mb-6">
              <span className="font-label-sm text-[#C8A24A] text-[10px] uppercase tracking-[0.3em] font-bold">
                VOL. 1 : HIGH-END KITCHENS
              </span>
            </motion.div>
            
            <motion.h1 variants={fadeUp} className="font-headline-xl text-white mb-6 leading-[1.1] text-6xl md:text-7xl">
              The Art of Gastronomy<br />
              Defined by Science.
            </motion.h1>
            
            <motion.p variants={fadeUp} className="font-body-md text-zinc-300 mb-10 max-w-xl text-lg opacity-90">
              Experience the zenith of culinary workspace design. Where industrial durability meets architectural elegance in every weld, hinge, and surface.
            </motion.p>
            
            <motion.div variants={fadeUp} className="flex flex-wrap gap-4">
              <Link href="/atelier" className="bg-[#C8A24A] text-black px-8 py-4 font-bold text-xs uppercase tracking-widest hover:bg-white transition-colors inline-block text-center">
                Explore Collection
              </Link>
              <Link href="/catalog" className="border border-[#C8A24A] text-[#C8A24A] px-8 py-4 font-bold text-xs uppercase tracking-widest hover:bg-[#C8A24A]/10 transition-colors inline-block text-center">
                Request Catalog
              </Link>
            </motion.div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="absolute right-12 bottom-24 hidden lg:flex items-center gap-4 glass-card px-6 py-3 rounded-full border border-white/10 backdrop-blur-md cursor-pointer hover:bg-white/5 transition-colors"
          >
            <div className="w-8 h-8 rounded-full bg-[#C8A24A] flex items-center justify-center">
              <span className="material-symbols-outlined text-black text-sm">arrow_downward</span>
            </div>
            <span className="text-[10px] uppercase tracking-widest font-bold text-white">Full Gallery</span>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 border-b border-white/5">
        <div className="max-w-[1440px] mx-auto px-12">
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center"
          >
            {[
              { value: "150+", label: "ENGINEERING STANDARDS" },
              { value: "25yr", label: "STRUCTURAL STABILITY" },
              { value: "0.01mm", label: "PRECISION TOLERANCE" },
              { value: "Global", label: "INSTALLATION REACH" },
            ].map((stat, i) => (
              <motion.div key={i} variants={fadeUp} className="flex flex-col items-center justify-center">
                <span className="font-headline-md text-[#C8A24A] text-4xl mb-3">{stat.value}</span>
                <span className="font-label-sm text-[10px] text-zinc-400 uppercase tracking-widest font-bold">{stat.label}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Industrial Excellence (Collections) */}
      <section className="py-[120px]">
        <div className="max-w-[1440px] mx-auto px-12">
          <div className="flex justify-between items-end mb-12">
            <div>
              <span className="font-label-sm text-[#C8A24A] text-[10px] uppercase tracking-[0.3em] font-bold block mb-4">COLLECTIONS</span>
              <h2 className="font-headline-lg text-white text-5xl">Industrial Excellence.</h2>
            </div>
            <div className="hidden md:flex gap-4">
              <button className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/5 transition-colors">
                <span className="material-symbols-outlined text-zinc-400">chevron_left</span>
              </button>
              <button className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/5 transition-colors">
                <span className="material-symbols-outlined text-[#C8A24A]">chevron_right</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                img: "https://lh3.googleusercontent.com/aida-public/AB6AXuC3gdrlUUGZhXklZQZQoKjHzXxZIJ14sYweEz7lGzQuBDT38jCbWtF7qpmx63DUgo8nT5ziIEYpEknOdZRe16kG0W9P4jAt1BLvHMD_QowbDlwru0zDZd87mkkE1Myj39hwz1WO7sXqnkFLAkrUQzU0rgq7q2M1sHM-wOrkJWknZSj69bOuEULLRqW-IWfLt1SZSp-3dEvnHJq5vqI6KHA_vkUZsrRp77Bij5PK7sxdQjRJYQWxcgiMIsgJFuW3lDM1U4QskmCyqjJX",
                title: "Titan 8-Burner Range",
                desc: "High-performance heavy-duty thermals for demanding culinary environments."
              },
              {
                img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBVvI9LUi2TK2k2jE53xObgJIPXZgdf1HXEdOzq4axpSd0MqrYoJMpBfQZNSBQTNlvHWgN2R_n1IjfIJr384XuZCNHQCEH3iufnbI-0qDFtwNQY9J9ZvLGnK6Au97fTMyxoz2C6H3i4em0REgYPf48C6nR0SXYiCPvqQdtqcePJxWpdW4BS3z_KQa0zpGgU421gmseygwl9cqJf1PBUjAsi_Bs3htezBdyx9Mn923eE7obc2MTRZNEid3tZi7az1EDvlbjuF_ZyHa4R",
                title: "Sub-Zero Modular Refrigeration",
                desc: "Precision cooling systems engineered for high-volume service throughput."
              },
              {
                img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCycsaE6gsBoboJQZWXH9KnH9Xk1-BoVjawE-Sa9DCH0Fz1g5fNrdiZNHj4-XN4aVCVb9IJFW2thIcxykW-zRcYeA3Cqk5C0avmrmTQPj9NX4x-fVki-fdnFzvjoVbIicDirj5uUMHA7X-YmwnsRXpxWSFAdS1svYp_DtufI1XQnbUd8YT0L3dEUiKmpQNaSGT-EG9Y8H9O0abY8jM-8yLZ1htK0WzX6DXogcIkISAqQ0L2ctrOfvMSrweRqZADL2NME2gYoyGzs9KR",
                title: "Indestructible Prep Surfaces",
                desc: "Surgical-grade 304L stainless steel welded into seamless monoblock counters."
              }
            ].map((col, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: i * 0.2 }}
                className="group cursor-pointer"
              >
                <div className="aspect-[4/5] bg-surface-container-low mb-6 overflow-hidden">
                  <img src={col.img} className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" alt={col.title} />
                </div>
                <h3 className="font-headline-md text-white text-2xl mb-2">{col.title}</h3>
                <p className="font-body-md text-zinc-400 text-sm mb-4 leading-relaxed line-clamp-2">{col.desc}</p>
                <Link href="#" className="font-label-sm text-[#C8A24A] text-[10px] uppercase tracking-[0.2em] font-bold flex items-center gap-2">
                  VIEW SPECS <span className="material-symbols-outlined text-[14px]">arrow_outward</span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* An Engineering Journey */}
      <section className="py-[120px] bg-[#161616]">
        <div className="max-w-[1440px] mx-auto px-12 text-center">
          <span className="font-label-sm text-[#C8A24A] text-[10px] uppercase tracking-[0.3em] font-bold block mb-4">THE BLUEPRINT</span>
          <h2 className="font-headline-lg text-white text-5xl mb-16">An Engineering Journey.</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
            {[
              { step: "01 / INITIATION", title: "Spatial Mapping", desc: "Laser-precision scans of the environment to plan the layout down to the millimeter.", icon: "architecture" },
              { step: "02 / SCHEMATICS", title: "CAD Realities", desc: "Digital prototyping where every electrical load and duct flow is calibrated to perfection.", icon: "vrpano" },
              { step: "03 / FABRICATION", title: "Artisan Forge", desc: "Carbon steel and 304L blocks are laser cut, TIG welded, and polished by hand.", icon: "precision_manufacturing" },
              { step: "04 / INSTALLATION", title: "Final Calibration", desc: "On-site execution by engineers who ensure your kitchen operation is a flawless ecosystem.", icon: "tune" },
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-[#1C1C1C] p-8 relative overflow-hidden group hover:bg-[#202020] transition-colors"
                style={{ height: "300px" }}
              >
                <span className="font-label-sm text-[#C8A24A] text-[10px] uppercase font-bold tracking-[0.2em] mb-4 block">{item.step}</span>
                <h3 className="font-headline-md text-white text-xl mb-3">{item.title}</h3>
                <p className="font-body-md text-zinc-400 text-xs leading-relaxed">{item.desc}</p>
                <div className="absolute bottom-8 right-8 text-zinc-700 opacity-20 group-hover:opacity-100 group-hover:text-[#C8A24A] transition-all duration-500">
                  <span className="material-symbols-outlined text-6xl">{item.icon}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* The Portfolio */}
      <section className="py-[120px]">
        <div className="max-w-[1440px] mx-auto px-12 text-center mb-16">
          <h2 className="font-headline-lg text-white text-5xl mb-4">The Portfolio.</h2>
          <p className="font-label-sm text-[#C8A24A] text-[10px] uppercase font-bold tracking-[0.3em]">
            BESPOKE COMMISSIONS FOR PREMIUM RESIDENCES AND LUXURY ESTATES GLOBALLY.
          </p>
        </div>
        
        <div className="max-w-[1440px] mx-auto px-12 grid grid-cols-1 md:grid-cols-2 gap-6 h-auto md:h-[800px]">
          {/* Main Large Image */}
          <div className="bg-surface-container overflow-hidden h-full">
            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBYcZ7HKYALYZckj9q8kRJTqbCukx1O3Pc6PeS4VaYxfIFw8ungCpLyx7C-O7TDsdoinHjnosGd83thr2zJGX4AT8YQhIeWNormCb9ypEBOh1zUzPlXTPH9qy0GSqBavQ56WdmRA1FqJ6anGaDpYQr8ztEcZxjn2esWlJ_QdOX3W1bPRkeSaUYlK96uzM1KMS6IAnTaiCSViREXZtXaewOFgWIwaqrY7B9-lG6jnHuJn7b7toVsMEZVr3LALPBg_riN649830kDmD08" className="w-full h-full object-cover filter brightness-[0.85] hover:brightness-100 transition-all duration-700 hover:scale-105" alt="Luxury black marble kitchen" />
          </div>
          
          <div className="grid grid-rows-2 gap-6 h-full">
            <div className="bg-surface-container overflow-hidden">
              <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBEBtBcTMXW9z31FBnjPP0WuJO8yAFKh8ccTIoRqoy1UpxjOaUcVf3HTZxxWR2yBXqMyqXmERqb724RXZUcMIrvaUpHWOP_s31bFt--719HBtCzqlb95FAqS1o-mlwbo6EkpoSXqwSvSNaWo0bNCsvaXr8hLwinpF-SwLprIGFNEWoNvidLoma9UYXpvNapiY4VodbLQN0SLeRubz4HmM05t4BdpXVqrRnjXGdXkCJstfpN0XZy52QoaWkBEcPqcGCuJ1MF-8GjmffT" className="w-full h-full object-cover filter brightness-[0.85] hover:brightness-100 transition-all duration-700 hover:scale-105" alt="Industrial unit detail" />
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-zinc-100 flex items-center justify-center">
                {/* White conceptual blocks from the image */}
                <div className="grid grid-cols-2 gap-1 w-full h-full bg-zinc-300 p-1">
                  <div className="bg-zinc-100"></div><div className="bg-zinc-100"></div>
                  <div className="bg-zinc-100"></div><div className="bg-zinc-100"></div>
                </div>
              </div>
              <div className="bg-surface-container overflow-hidden">
                <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuAvfU5LXXKoOXiGW2aBjCPnVYtb5pFp7C2lB-rr2Ca8Z4m1VxOF_fT13ZJX1SLmCC-XPWogQchiR3D3eAJvuWclvoq_tb4RAUT20Vtb0jde3_R29s1N-dAvLBbswCoay2lqyWz22Tx4HmwcOse_J-Iix6jBRg70CNXNMbtkSpWUK-V7JajGC6ZRVIXCLnIUsfodLoBQDT7BeCAOHrLQxoOlDFMk6cvqPgEUOrHEuZNLlDKplbaK8iKVSWzDhlnGpFmm0loarIFamBK5" className="w-full h-full object-cover filter brightness-[0.85] hover:brightness-100 transition-all duration-700 hover:scale-105" alt="Burner dials detail" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features / Testimonial */}
      <section className="py-[120px] bg-[#161616]">
        <div className="max-w-[1440px] mx-auto px-12 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuCe2zTZBbqExFN8xlBxxtoZiQ63q0Ncw4jDyqIseDX-B0Z_TZzsqnf0iRJBattDmGzaRpDF6Glb8o-7DcAa-5bZNRcAwuldRTnEtD-pN3hl4aTL5IBpHiLPvz1bvzBHVEK1vkWW75SfJ8_zGTBRuxp3jiWFK9tHcp5GYR4k073Og8jX5GwBzRINerYncoJi7jA8-9u901__KAhR6kZyfe5lGXny5PNnacVNmiar4N16rrCCmIhlJae2Prc3jZ6fxXh612DLofWOx-zp" className="w-full aspect-[4/5] object-cover grayscale" alt="Engineer at forge" />
            <div className="absolute -bottom-8 -right-8 glass-card border border-white/10 p-6 max-w-[280px] bg-[#1a1a1a]/90 backdrop-blur-md">
              <span className="font-label-sm text-[#C8A24A] text-[10px] uppercase font-bold tracking-[0.2em] mb-2 block">PHILOSOPHY</span>
              <p className="font-headline-md text-white italic text-lg leading-snug">"Precision is our only philosophy."</p>
            </div>
          </div>
          
          <div>
            <span className="font-label-sm text-[#C8A24A] text-[10px] uppercase tracking-[0.3em] font-bold block mb-4">ENGINEERED FOR THE BEST</span>
            <h2 className="font-headline-lg text-white text-5xl mb-12 leading-tight">Built for the <br /> 1% of Culinarians.</h2>
            
            <div className="space-y-8">
              {[
                { title: "Unmatched Material", desc: "Our frames are constructed from high-tensile 304L grade steel, providing zero-flex rigidity and absolute hygiene." },
                { title: "Thermal Management", desc: "Integrated thermal shedding ensures exterior surfaces stay cool to the touch despite extreme thermal outputs." },
                { title: "Structural Longevity", desc: "Sustainable strength durability so your given kitchen is designed to be the heirloom of your residential investments." }
              ].map((feat, i) => (
                <div key={i} className="flex gap-4">
                  <div className="mt-1">
                    <span className="material-symbols-outlined text-[#C8A24A] text-xl">verified</span>
                  </div>
                  <div>
                    <h4 className="font-headline-md text-white text-lg mb-1">{feat.title}</h4>
                    <p className="font-body-md text-zinc-400 text-sm leading-relaxed">{feat.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Start Your Legacy CTA */}
      <section className="py-[120px] bg-[#121212]">
        <div className="max-w-[1000px] mx-auto px-12">
          <div className="bg-[#1A1A1A] border border-white/5 p-20 text-center flex flex-col items-center justify-center">
            <h2 className="font-headline-lg text-white text-5xl mb-6">Start Your Legacy.</h2>
            <p className="font-label-sm text-zinc-400 text-xs uppercase font-bold tracking-[0.2em] mb-10 text-center max-w-sm mx-auto leading-relaxed">
              CONSULT WITH AN EXPERT TO BEGIN CRAFTING YOUR BESPOKE KITCHEN EXPERIENCE.
            </p>
            <Link href="/consultation" className="bg-[#C8A24A] text-black px-10 py-5 font-bold text-xs uppercase tracking-[0.1em] hover:bg-white transition-colors inline-block mt-4">
              EXPLORE WHAT IS POSSIBLE IN YOUR HOME
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
