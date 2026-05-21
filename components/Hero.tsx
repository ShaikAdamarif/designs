"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { CONTACT } from "@/lib/contact";

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <Image src="/assets/hero.jpg" alt="" fill priority className="object-cover opacity-50" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/60 to-black" />
      <div className="relative max-w-6xl mx-auto px-6 py-28 md:py-40 text-center">
        <motion.div initial={{opacity:0,scale:.85}} animate={{opacity:1,scale:1}} transition={{duration:.9}}
          className="inline-block">
          <Image src="/assets/logo.png" alt="logo" width={140} height={140} className="mx-auto animate-float drop-shadow-[0_0_30px_rgba(212,175,55,.7)]" />
        </motion.div>
        <motion.h1 initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:.2,duration:.8}}
          className="mt-6 text-4xl md:text-6xl font-extrabold tracking-wider gold-text">
          {CONTACT.brand}
        </motion.h1>
        <p className="mt-3 text-gold/80 tracking-[0.35em] text-xs md:text-sm">{CONTACT.tagline}</p>
        <motion.p initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.5}}
          className="mt-6 max-w-2xl mx-auto text-gold/70">
          Premium editing & design crafted with cinematic precision. Logos, thumbnails, photos, videos & cards — delivered fast.
        </motion.p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <a href="#services" className="px-6 py-3 rounded-full bg-gold-grad text-black font-semibold shadow-gold hover:shadow-goldStrong transition">Explore Services</a>
          <a href="#contact" className="px-6 py-3 rounded-full gold-border text-gold hover:bg-gold/10 transition">Contact Us</a>
        </div>
      </div>
    </section>
  );
}
