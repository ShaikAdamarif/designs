"use client";
import Image from "next/image";
import { CONTACT } from "@/lib/contact";
import { Mail, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-gold/20 bg-black/80 mt-10">
      <div className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-3 gap-10">
        <div>
          <div className="flex items-center gap-3">
            <Image src="/assets/logo.png" alt="logo" width={56} height={56} className="rounded-full shadow-gold"/>
            <div>
              <div className="gold-text font-bold tracking-widest">{CONTACT.brand}</div>
              <div className="text-[10px] text-gold/70 tracking-[0.3em]">{CONTACT.tagline}</div>
            </div>
          </div>
          <p className="mt-4 text-gold/70 text-sm">Premium editing & design studio.</p>
        </div>
        <div>
          <h4 className="gold-text font-semibold mb-3">Quick Links</h4>
          <ul className="space-y-2 text-gold/80 text-sm">
            <li><a href="#about" className="hover:text-gold-light">About</a></li>
            <li><a href="#services" className="hover:text-gold-light">Services</a></li>
            <li><a href="#portfolio" className="hover:text-gold-light">Portfolio</a></li>
            <li><a href="#reviews" className="hover:text-gold-light">Reviews</a></li>
            <li><a href="#contact" className="hover:text-gold-light">Contact</a></li>
          </ul>
        </div>
        <div>
          <h4 className="gold-text font-semibold mb-3">Connect</h4>
          <div className="flex gap-3 mb-4">
            <a aria-label="Email" href={`mailto:${CONTACT.email}`} className="p-3 gold-border rounded-full hover:bg-gold/10 hover:shadow-gold transition"><Mail size={18} className="text-gold"/></a>
            <a aria-label="Phone" href={`tel:${CONTACT.phone}`} className="p-3 gold-border rounded-full hover:bg-gold/10 hover:shadow-gold transition"><Phone size={18} className="text-gold"/></a>
          </div>
          <div className="text-gold/70 text-sm">{CONTACT.phoneDisplay}</div>
          <div className="text-gold/70 text-sm">{CONTACT.email}</div>
        </div>
      </div>
      <div className="text-center text-gold/60 text-xs py-5 border-t border-gold/10">
        © 2026 {CONTACT.brand} Studio. All Rights Reserved.
      </div>
    </footer>
  );
}
