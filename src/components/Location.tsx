"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default function Location() {
  return (
    <section id="location" className="py-24 bg-white relative">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <h2 className="text-sm font-bold text-gold tracking-[0.3em] uppercase mb-4">Find Us</h2>
              <h3 className="text-4xl md:text-5xl font-serif font-bold mb-6 text-foreground">Visit <span className="text-gradient-gold">Spirit Embassy</span> Nairobi</h3>
              <p className="text-foreground/70 text-lg max-w-lg">
                We are located in the heart of Nairobi, ready to welcome you to our vibrant community of believers.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-gold/10 rounded-lg text-gold">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-foreground uppercase text-xs tracking-widest mb-1">Address</h4>
                  <p className="text-foreground/80">Shimo la Tewa Close, Nairobi, Kenya, 00100</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="p-3 bg-gold/10 rounded-lg text-gold">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-foreground uppercase text-xs tracking-widest mb-1">Service Times</h4>
                  <p className="text-foreground/80">Sundays: 10:00 AM & 5:00 PM</p>
                  <p className="text-foreground/80 text-sm opacity-60">Always Open for Prayer</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="p-3 bg-gold/10 rounded-lg text-gold">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-foreground uppercase text-xs tracking-widest mb-1">Phone</h4>
                  <p className="text-foreground/80">+254 790 557 229</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="p-3 bg-gold/10 rounded-lg text-gold">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-foreground uppercase text-xs tracking-widest mb-1">Email</h4>
                  <p className="text-foreground/80">spiritembassy.kenya@gmail.com</p>
                </div>
              </div>
            </div>

            <a 
              href="https://www.google.com/maps/place/Spirit+Embassy+Nairobi/@-1.3058375,36.8287845,17z/data=!3m1!4b1!4m6!3m5!1s0x182f110077ca02f9:0x477ea274cde53687!8m2!3d-1.3058375!4d36.8313594!16s%2Fg%2F11wx4bjtq4?entry=ttu"
              target="_blank"
              className="inline-block px-8 py-4 bg-blue-dark text-white rounded-xl hover:bg-blue-dark/90 transition-all font-bold tracking-wide"
            >
              GET DIRECTIONS
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative h-[500px] w-full rounded-3xl overflow-hidden border border-white/10 shadow-2xl shadow-blue-dark/50"
          >
            {/* Embedded Map or Placeholder Image */}
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m12!1m3!1d3988.811617658971!2d36.8313594!3d-1.3058375!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182f110077ca02f9%3A0x477ea274cde53687!2sSpirit+Embassy+Nairobi!5e0!3m2!1sen!2ske!4v1715414500000!5m2!1sen!2ske" 
              className="absolute inset-0 w-full h-full grayscale opacity-70 contrast-125"
              style={{ border: 0 }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
            <div className="absolute inset-0 pointer-events-none border-4 border-gold/20 rounded-3xl"></div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
