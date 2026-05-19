"use client";

import { motion } from "framer-motion";

const leaders = [
  {
    name: "Prophets Uebert & BeBe Angel",
    role: "Founders & Presidents",
    description: "The highly esteemed Prophets of the Good News World, leading a global movement of God's power and grace.",
    image: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?q=80&w=2070&auto=format&fit=crop", // Placeholder
  },
  {
    name: "Minister Silas Angel",
    role: "Senior Minister, SE Nairobi",
    description: "Dedicated to shepherd the flock in Nairobi with wisdom, love, and the prophetic mantle of the Good News.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1974&auto=format&fit=crop", // Placeholder
  }
];

export default function Leadership() {
  return (
    <section id="leadership" className="py-24 bg-background overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-sm font-bold text-gold tracking-[0.3em] uppercase mb-4">Our Leadership</h2>
          <p className="text-4xl md:text-5xl font-serif font-bold">Guided by the <span className="text-gradient-gold">Prophetic</span></p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {leaders.map((leader, index) => (
            <motion.div
              key={leader.name}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="group relative"
            >
              <div className="relative h-[500px] w-full rounded-2xl overflow-hidden mb-6 border border-white/10">
                <div className="absolute inset-0 bg-gradient-to-t from-blue-dark to-transparent opacity-60 z-10"></div>
                {/* Image Placeholder */}
                <div 
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                  style={{ backgroundImage: `url(${leader.image})` }}
                ></div>
                
                <div className="absolute bottom-0 left-0 right-0 p-8 z-20">
                  <h3 className="text-3xl font-serif font-bold text-white mb-2">{leader.name}</h3>
                  <p className="text-gold font-medium tracking-wider uppercase text-sm mb-4">{leader.role}</p>
                  <p className="text-white/70 text-sm max-w-md line-clamp-3 group-hover:line-clamp-none transition-all duration-300">
                    {leader.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
