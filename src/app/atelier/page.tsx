"use client";

import Link from "next/link";
import { motion, Variants } from "framer-motion";

export default function Atelier() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  return (
    <main className="flex-1 w-full bg-surface">
      {/* Hero Section */}
      <section className="relative h-[614px] min-h-[500px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black/60 z-10"></div>
          <motion.div
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 2, ease: "easeOut" }}
            className="w-full h-full bg-center bg-cover"
            style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuA08qu6ie_qHyIdCjbtV674fXH4j587kfUHUiLLFAHEvrHtjXVGiD0jlGZ4uSs0gvLqfMLB9mAzBdbBR1_o61fMhbGBSFu4ss3zTVc5yc_AYYNnZtTh5Th04Yno6Uz2EMTIjGts_5-7sYC45hfQFeeef0eMkXuIrQpsGavQfKkMDyP86fi7gq2jWrG2FxZm0iDUoZTm2suLHRfYdPOFuRB-UEQ8E-KhBJIEEgWUZavIDn7GXcGWcSYjN7gMlGaxGVDQvS8862P8jWzr")' }}
          ></motion.div>
        </div>
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="relative z-20 text-center px-4 max-w-4xl pt-24"
        >
          <h1 className="text-on-surface font-headline-xl mb-6">
            The Catalogue <span className="text-primary">—</span> Precision Engineered Systems
          </h1>
          <p className="text-on-surface-variant text-xl md:text-2xl font-body-lg max-w-2xl mx-auto opacity-90 mb-10">
            Bespoke culinary instruments for the world&apos;s most demanding environments.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="#collections" className="bg-[#C8A24A] text-black px-8 py-4 rounded-lg font-bold uppercase tracking-widest text-sm hover:scale-105 transition-transform inline-block text-center">
              View Collections
            </Link>
            <Link href="/catalog" className="glass-panel text-white border border-[#C8A24A]/40 px-8 py-4 rounded-lg font-bold uppercase tracking-widest text-sm hover:border-[#C8A24A] transition-all inline-block text-center">
              Technical Spec Sheets
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Sticky Filter Bar */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1 }}
        className="sticky top-20 z-40 glass-nav border-b border-outline-variant/30"
      >
        <div className="max-w-7xl mx-auto px-10 py-4 overflow-x-auto no-scrollbar">
          <div className="flex items-center gap-2 md:gap-4 min-w-max">
            <button className="h-10 px-6 rounded-full bg-primary text-on-primary text-xs font-bold uppercase tracking-widest whitespace-nowrap hover:scale-105 transition-transform">All Systems</button>
            <button className="h-10 px-6 rounded-full border border-outline-variant hover:border-primary text-on-surface-variant hover:text-primary text-xs font-bold uppercase tracking-widest transition-all whitespace-nowrap">Thermal (Ranges &amp; Ovens)</button>
            <button className="h-10 px-6 rounded-full border border-outline-variant hover:border-primary text-on-surface-variant hover:text-primary text-xs font-bold uppercase tracking-widest transition-all whitespace-nowrap">Cryo (Refrigeration)</button>
            <button className="h-10 px-6 rounded-full border border-outline-variant hover:border-primary text-on-surface-variant hover:text-primary text-xs font-bold uppercase tracking-widest transition-all whitespace-nowrap">Preparation (Stainless Steel)</button>
            <button className="h-10 px-6 rounded-full border border-outline-variant hover:border-primary text-on-surface-variant hover:text-primary text-xs font-bold uppercase tracking-widest transition-all whitespace-nowrap">Extraction</button>
          </div>
        </div>
      </motion.div>

      {/* Product Grid */}
      <div id="collections" className="flex-1 py-[120px] px-10 max-w-7xl mx-auto w-full">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {/* Card 1 */}
          <motion.div variants={itemVariants} className="group relative aspect-[4/5] rounded-xl overflow-hidden bg-surface-container border border-outline-variant/20 hover:border-primary/50 transition-all cursor-pointer">
            <div className="absolute inset-0 bg-cover bg-center group-hover:scale-110 transition-transform duration-700" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuC3gdrlUUGZhXklZQZQoKjHzXxZIJ14sYweEz7lGzQuBDT38jCbWtF7qpmx63DUgo8nT5ziIEYpEknOdZRe16kG0W9P4jAt1BLvHMD_QowbDlwru0zDZd87mkkE1Myj39hwz1WO7sXqnkFLAkrUQzU0rgq7q2M1sHM-wOrkJWknZSj69bOuEULLRqW-IWfLt1SZSp-3dEvnHJq5vqI6KHA_vkUZsrRp77Bij5PK7sxdQjRJYQWxcgiMIsgJFuW3lDM1U4QskmCyqjJX")' }}></div>
            <div className="absolute inset-0 product-card-overlay z-10"></div>
            <div className="absolute top-6 left-6 z-20">
              <span className="glass-panel px-3 py-1 rounded-full text-[10px] font-bold text-primary uppercase tracking-tighter">Thermal</span>
            </div>
            <div className="absolute inset-x-0 bottom-0 p-8 z-20 flex flex-col justify-end">
              <p className="text-primary text-sm font-bold uppercase tracking-widest mb-2">From ₹4.5L</p>
              <h3 className="text-white font-headline-md mb-3 text-2xl group-hover:-translate-y-2 transition-transform duration-500">S-Series Wok Range</h3>
              <p className="text-on-surface-variant text-sm mb-6 opacity-0 group-hover:opacity-100 transition-all duration-500 line-clamp-2 -translate-y-4 group-hover:-translate-y-2">
                High-output thermal engineering with titanium-coated burners for professional intensity.
              </p>
              <div className="flex items-center gap-3 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
                <Link href="/products/s-series-wok-range" className="flex-1 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 py-2 rounded text-xs font-bold uppercase text-center focus:outline-none">View Details</Link>
                <button className="p-2 bg-primary/20 hover:bg-primary/40 border border-primary/50 text-primary rounded-full transition-colors flex items-center justify-center">
                  <span className="material-symbols-outlined text-[18px]">settings_input_component</span>
                </button>
              </div>
            </div>
          </motion.div>

          {/* Card 2 */}
          <motion.div variants={itemVariants} className="group relative aspect-[4/5] rounded-xl overflow-hidden bg-surface-container border border-outline-variant/20 hover:border-primary/50 transition-all cursor-pointer">
            <div className="absolute inset-0 bg-cover bg-center group-hover:scale-110 transition-transform duration-700" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBVvI9LUi2TK2k2jE53xObgJIPXZgdf1HXEdOzq4axpSd0MqrYoJMpBfQZNSBQTNlvHWgN2R_n1IjfIJr384XuZCNHQCEH3iufnbI-0qDFtwNQY9J9ZvLGnK6Au97fTMyxoz2C6H3i4em0REgYPf48C6nR0SXYiCPvqQdtqcePJxWpdW4BS3z_KQa0zpGgU421gmseygwl9cqJf1PBUjAsi_Bs3htezBdyx9Mn923eE7obc2MTRZNEid3tZi7az1EDvlbjuF_ZyHa4R")' }}></div>
            <div className="absolute inset-0 product-card-overlay z-10"></div>
            <div className="absolute top-6 left-6 z-20">
              <span className="glass-panel px-3 py-1 rounded-full text-[10px] font-bold text-primary uppercase tracking-tighter">Cryo</span>
            </div>
            <div className="absolute inset-x-0 bottom-0 p-8 z-20">
              <p className="text-primary text-sm font-bold uppercase tracking-widest mb-2">Modular System</p>
              <h3 className="text-white font-headline-md mb-3 text-2xl group-hover:-translate-y-2 transition-transform duration-500">Sub-Zero Modular Systems</h3>
              <p className="text-on-surface-variant text-sm mb-6 opacity-0 group-hover:opacity-100 transition-all duration-500 -translate-y-4 group-hover:-translate-y-2">
                Precision-chilled modular cabinetry for high-volume service and ingredient integrity.
              </p>
              <div className="flex items-center gap-3 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
                <Link href="/products/s-series-wok-range" className="flex-1 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 py-2 rounded text-xs font-bold uppercase text-center block">View Details</Link>
                <button className="p-2 bg-primary/20 border border-primary/50 text-primary rounded-full transition-colors flex items-center justify-center hover:bg-primary/40"><span className="material-symbols-outlined text-[18px]">ac_unit</span></button>
              </div>
            </div>
          </motion.div>

          {/* Card 3 */}
          <motion.div variants={itemVariants} className="group relative aspect-[4/5] rounded-xl overflow-hidden bg-surface-container border border-outline-variant/20 hover:border-primary/50 transition-all cursor-pointer">
            <div className="absolute inset-0 bg-cover bg-center group-hover:scale-110 transition-transform duration-700" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCycsaE6gsBoboJQZWXH9KnH9Xk1-BoVjawE-Sa9DCH0Fz1g5fNrdiZNHj4-XN4aVCVb9IJFW2thIcxykW-zRcYeA3Cqk5C0avmrmTQPj9NX4x-fVki-fdnFzvjoVbIicDirj5uUMHA7X-YmwnsRXpxWSFAdS1svYp_DtufI1XQnbUd8YT0L3dEUiKmpQNaSGT-EG9Y8H9O0abY8jM-8yLZ1htK0WzX6DXogcIkISAqQ0L2ctrOfvMSrweRqZADL2NME2gYoyGzs9KR")' }}></div>
            <div className="absolute inset-0 product-card-overlay z-10"></div>
            <div className="absolute top-6 left-6 z-20">
              <span className="glass-panel px-3 py-1 rounded-full text-[10px] font-bold text-primary uppercase tracking-tighter">Preparation</span>
            </div>
            <div className="absolute inset-x-0 bottom-0 p-8 z-20">
              <p className="text-primary text-sm font-bold uppercase tracking-widest mb-2">Medical Grade Steel</p>
              <h3 className="text-white font-headline-md mb-3 text-2xl group-hover:-translate-y-2 transition-transform duration-500">Precision Prep Stations</h3>
              <p className="text-on-surface-variant text-sm mb-6 opacity-0 group-hover:opacity-100 transition-all duration-500 -translate-y-4 group-hover:-translate-y-2">
                Medical-grade 304L stainless steel workstations with seamless hygienic welds.
              </p>
              <div className="flex items-center gap-3 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
                <Link href="/products/s-series-wok-range" className="flex-1 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 py-2 rounded text-xs font-bold uppercase text-center block">View Details</Link>
                <button className="p-2 bg-primary/20 border border-primary/50 text-primary rounded-full transition-colors flex items-center justify-center hover:bg-primary/40"><span className="material-symbols-outlined text-[18px]">architecture</span></button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </main>
  );
}
