"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import type { Service } from "@/lib/db";
import { Phone, Mail } from "lucide-react";

export default function ServicesGrid({ services }: { services: Service[] }) {
  return (
    <section id="services" className="max-w-7xl mx-auto px-6 py-20">
      <h2 className="text-center text-3xl md:text-4xl font-bold gold-text mb-12">Our Services</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
        {services.map((s, i) => (
          <motion.article key={s.id}
            initial={{opacity:0, y:30}} whileInView={{opacity:1,y:0}} viewport={{once:true}}
            transition={{delay: i*0.08, duration:.6}}
            whileHover={{ scale: 1.02 }}
            className="relative gold-card shine overflow-hidden">
            <div className="relative w-full aspect-[4/3]">
              <Image src={s.image} alt={s.title} fill className="object-cover" sizes="(max-width:768px)100vw,33vw"/>
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent"/>
            </div>
            <div className="p-5">
              <h3 className="text-xl font-bold text-gold-light">{s.title}</h3>
              <ul className="mt-3 space-y-1 text-gold/80 text-sm">
                {(s.features as string[]).map(f=>(<li key={f}>✓ {f}</li>))}
              </ul>
              <div className="mt-4 text-gold font-semibold">💰 {s.price}</div>
              <div className="mt-5 flex gap-3">
                <a href={`tel:${s.phone}`} className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg bg-gold-grad text-black text-sm font-semibold hover:shadow-gold transition">
                  <Phone size={16}/> Call
                </a>
                <a href={`mailto:${s.email}?subject=Order: ${encodeURIComponent(s.title)}`} className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg gold-border text-gold text-sm hover:bg-gold/10 transition">
                  <Mail size={16}/> Email
                </a>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
