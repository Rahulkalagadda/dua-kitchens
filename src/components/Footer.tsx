"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer className="w-full border-t border-white/5 py-24 bg-[#0A0A0A] relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[1440px] h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent"></div>
      
      <div className="max-w-[1440px] mx-auto px-12 grid grid-cols-1 md:grid-cols-2 gap-12 items-end relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="text-xl font-bold text-[#C8A24A] mb-8 uppercase tracking-widest font-headline-md">
            Dua Kitchens
          </div>
          <p className="font-body-md text-neutral-500 mb-12 max-w-sm">
            Engineering high-performance culinary environments for private residences globally.
          </p>
          <div className="font-headline-md text-xs tracking-[0.2em] uppercase text-neutral-600">
            © 2024 Dua Kitchens. Engineering the Art of Gastronomy.
          </div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-col items-start md:items-end space-y-8"
        >
          <div className="flex flex-wrap gap-8">
            {[
              { name: "Instagram", href: "https://instagram.com" },
              { name: "LinkedIn", href: "https://linkedin.com" },
              { name: "Contact Us", href: "/consultation" },
              { name: "Press Kit", href: "/press" }
            ].map((item) => (
              <Link key={item.name} href={item.href} className="font-headline-md text-xs tracking-widest uppercase text-neutral-500 hover:text-[#C8A24A] transition-colors duration-300 relative group">
                {item.name}
                <span className="absolute -bottom-2 left-0 w-0 h-[1px] bg-[#C8A24A] transition-all duration-300 group-hover:w-full"></span>
              </Link>
            ))}
          </div>
          <div className="text-neutral-700 text-xs uppercase tracking-widest font-label-sm">
            Global Headquarters: Milan — London — Dubai
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
