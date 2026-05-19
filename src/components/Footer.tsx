"use client";

import Link from "next/link";
import { Facebook, Instagram, Youtube, Music2 } from "lucide-react";

const socialLinks = [
  { name: "Facebook", icon: <Facebook size={20} />, href: "https://www.facebook.com/SpiritEmbassyNairobi/" },
  { name: "Instagram", icon: <Instagram size={20} />, href: "https://www.instagram.com/spiritembassynairobi/" },
  { name: "TikTok", icon: <Music2 size={20} />, href: "https://www.tiktok.com/@spiritembassynairobi" },
  { name: "YouTube", icon: <Youtube size={20} />, href: "https://www.youtube.com/@UebertAngel" },
];

export default function Footer() {
  return (
    <footer className="bg-white py-16 border-t border-gray-200">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="inline-block mb-6">
              <span className="text-3xl font-serif font-bold text-gradient-gold">SPIRIT EMBASSY</span>
              <span className="block text-xs tracking-[0.5em] text-gold/60 uppercase">Nairobi Branch</span>
            </Link>
            <p className="text-foreground/50 max-w-sm mb-8 leading-relaxed">
              Spirit Embassy is a global ministry dedicated to bringing the Good News of God&apos;s grace to all nations. Join us at our Nairobi branch and experience the miraculous.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  className="w-10 h-10 rounded-full glass border border-white/10 flex items-center justify-center text-gold hover:bg-gold hover:text-blue-dark transition-all duration-300"
                  aria-label={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold uppercase tracking-widest text-sm mb-6">Quick Links</h4>
            <ul className="space-y-4">
              <li><Link href="#about" className="text-foreground/60 hover:text-gold transition-colors">About SE Nairobi</Link></li>
              <li><Link href="#leadership" className="text-foreground/60 hover:text-gold transition-colors">Our Leadership</Link></li>
              <li><Link href="#location" className="text-foreground/60 hover:text-gold transition-colors">Visit Us</Link></li>
              <li><Link href="https://goodnewsworld.com" className="text-foreground/60 hover:text-gold transition-colors">Good News World</Link></li>
              <li><Link href="https://uebertangel.org" className="text-foreground/60 hover:text-gold transition-colors">Uebert Angel Ministries</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold uppercase tracking-widest text-sm mb-6">Global Ministry</h4>
            <ul className="space-y-4">
              <li className="text-foreground/60">AtomGram</li>
              <li className="text-foreground/60">Good News TV</li>
              <li className="text-foreground/60">Millionaire Academy</li>
              <li className="text-foreground/60">Uebert Angel Foundation</li>
            </ul>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:row items-center justify-between gap-6">
          <p className="text-foreground/40 text-sm">
            © {new Date().getFullYear()} Spirit Embassy Nairobi. All Rights Reserved.
          </p>
          <div className="flex space-x-8 text-sm text-foreground/40">
            <Link href="#" className="hover:text-gold transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-gold transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
