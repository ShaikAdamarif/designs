"use client";
import { motion } from "framer-motion";
const cats = ["Thumbnails","Logos","Cards","Photo Editing","Posters"];
export default function Portfolio() {
  return (
    <section id="portfolio" className="max-w-6xl mx-auto px-6 py-20 text-center">
      <h2 className="text-3xl md:text-4xl font-bold gold-text mb-3">My Recent Work</h2>
      <p className="text-gold/70 mb-10">A glimpse of categories I craft.</p>
      <div className="flex flex-wrap justify-center gap-4">
        {cats.map((c,i)=>(
          <motion.span key={c} initial={{opacity:0,y:10}} whileInView={{opacity:1,y:0}} viewport={{once:true}}
            transition={{delay:i*0.08}}
            className="px-6 py-3 rounded-full gold-border text-gold hover:bg-gold/10 hover:shadow-gold transition cursor-pointer">
            {c}
          </motion.span>
        ))}
      </div>
    </section>
  );
}
