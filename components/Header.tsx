"use client";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { motion } from "framer-motion";
import { CONTACT } from "@/lib/contact";

export default function Header({ isAdmin }: { isAdmin: boolean }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-black/70 border-b border-gold/30">
      <div className="max-w-7xl mx-auto px-5 py-3 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <Image src="/assets/logo.png" alt="logo" width={48} height={48} className="rounded-full shadow-gold" />
          <div>
            <div className="gold-text font-bold text-lg tracking-widest">{CONTACT.brand}</div>
            <div className="text-[10px] text-gold/70 tracking-[0.3em]">{CONTACT.tagline}</div>
          </div>
        </Link>
        <nav className="hidden md:flex gap-7 text-sm text-gold/90">
          <a href="#about" className="hover:text-gold-light transition">About</a>
          <a href="#services" className="hover:text-gold-light transition">Services</a>
          <a href="#portfolio" className="hover:text-gold-light transition">Portfolio</a>
          <a href="#why" className="hover:text-gold-light transition">Why Us</a>
          <a href="#reviews" className="hover:text-gold-light transition">Reviews</a>
          <a href="#contact" className="hover:text-gold-light transition">Contact</a>
        </nav>
        {isAdmin && (
          <div className="relative">
            <button onClick={()=>setOpen(o=>!o)} className="text-gold text-2xl px-2 hover:text-gold-light" aria-label="menu">⋮</button>
            {open && (
              <motion.div initial={{opacity:0,y:-6}} animate={{opacity:1,y:0}}
                className="absolute right-0 mt-2 w-44 gold-card p-2 text-sm">
                <Link href="/admin" className="block px-3 py-2 hover:text-gold-light">Admin Panel</Link>
                <button onClick={async()=>{await fetch("/api/auth/logout",{method:"POST"});location.reload();}}
                  className="w-full text-left px-3 py-2 hover:text-gold-light">Logout</button>
              </motion.div>
            )}
          </div>
        )}
      </div>
    </header>
  );
}
