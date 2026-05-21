"use client";
import { motion } from "framer-motion";
const items = ["Fast Delivery","Professional Quality","Affordable Price","Unlimited Creativity","Friendly Support","Custom Designs"];
export default function WhyUs() {
  return (
    <section id="why" className="max-w-6xl mx-auto px-6 py-20">
      <h2 className="text-center text-3xl md:text-4xl font-bold gold-text mb-10">Why Choose Us</h2>
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5">
        {items.map((t,i)=>(
          <motion.div key={t} initial={{opacity:0,scale:.9}} whileInView={{opacity:1,scale:1}} viewport={{once:true}}
            transition={{delay:i*0.07}}
            className="gold-card p-5 text-center hover:animate-glow">
            <div className="text-2xl">✅</div>
            <div className="mt-2 text-gold-light font-semibold">{t}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
