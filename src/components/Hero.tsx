"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden bg-white">
      {/* Background Image Placeholder */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1438032005730-c779502df39b?q=80&w=2071&auto=format&fit=crop')] bg-cover bg-center opacity-20"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-white/50"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block px-4 py-1 rounded-full glass border border-gold/30 text-gold text-xs font-bold tracking-[0.3em] uppercase mb-6">
            Welcome to the Good News World
          </span>
          <h1 className="text-5xl md:text-8xl font-serif font-bold mb-6 leading-tight">
            SPIRIT EMBASSY <br />
            <span className="text-gradient-gold italic">NAIROBI</span>
          </h1>
          <p className="text-lg md:text-2xl text-foreground/80 max-w-2xl mx-auto mb-10 font-light">
            Experiencing the presence of God and the power of the Good News in the heart of Kenya.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="px-8 py-4 bg-gold text-blue-dark rounded-full font-bold text-lg hover:bg-gold-light transition-all transform hover:scale-105 shadow-xl shadow-gold/20">
              JOIN US THIS SUNDAY
            </button>
            <button className="px-8 py-4 bg-white text-blue-dark border border-blue-dark/10 rounded-full font-bold text-lg hover:bg-blue-dark/5 transition-all shadow-sm">
              WATCH ONLINE
            </button>
          </div>
        </motion.div>
      </div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-gold opacity-50"
      >
        <ChevronDown size={32} />
      </motion.div>
    </section>
  );
}
