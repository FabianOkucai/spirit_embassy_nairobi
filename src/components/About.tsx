"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

const features = [
  "Prophetic Guidance & Revelation",
  "The Unadulterated Word of God",
  "Signs, Wonders & Miracles",
  "A Global Community of Believers",
  "Empowerment & Life Transformation",
  "Dynamic Youth & Kids Ministry"
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-background relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gold/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-deep/5 blur-[120px] rounded-full translate-y-1/2 -translate-x-1/2"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:row items-center gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:w-1/2"
          >
            <h2 className="text-sm font-bold text-gold tracking-[0.3em] uppercase mb-4 text-center lg:text-left">Who We Are</h2>
            <h3 className="text-4xl md:text-6xl font-serif font-bold mb-8 leading-tight text-center lg:text-left">
              Bringing the <span className="text-gradient-gold">Good News</span> to Nairobi
            </h3>
            <p className="text-foreground/70 text-lg mb-8 leading-relaxed text-center lg:text-left">
              Spirit Embassy Nairobi is a branch of the global Spirit Embassy (The Good News World) ministry. 
              Under the spiritual leadership of Prophets Uebert and BeBe Angel, we are committed to seeing 
              lives transformed through the power of the Gospel and the Prophetic.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <CheckCircle2 className="text-gold flex-shrink-0" size={20} />
                  <span className="text-foreground/80 font-medium">{feature}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:w-1/2 relative"
          >
            <div className="relative rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
              {/* Placeholder for About Image */}
              <div className="aspect-square bg-blue-dark">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1544427928-c49cdfebf49c?q=80&w=2035&auto=format&fit=crop')] bg-cover bg-center mix-blend-overlay opacity-60"></div>
                <div className="absolute inset-0 bg-gradient-to-tr from-blue-dark/80 via-transparent to-gold/10"></div>
              </div>
              <div className="absolute bottom-8 left-8 right-8 glass p-8 rounded-2xl border-white/10">
                <p className="text-white italic text-lg font-serif mb-4">
                  &quot;Our mission is to bring the God-kind of life to everyone, everywhere, through the Good News of God&apos;s Grace.&quot;
                </p>
                <p className="text-gold font-bold uppercase tracking-widest text-sm">— Prophet Uebert Angel</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
