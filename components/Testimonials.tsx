"use client";
import { motion } from "framer-motion";
const reviews = [
  { stars:5, text:"Amazing thumbnail designs and very fast delivery!", name:"Rahul" },
  { stars:5, text:"Professional logo design at affordable price.", name:"Aisha" },
  { stars:5, text:"My reels look cinematic now. Highly recommended.", name:"Karan" }
];
export default function Testimonials() {
  return (
    <section id="reviews" className="max-w-6xl mx-auto px-6 py-20">
      <h2 className="text-center text-3xl md:text-4xl font-bold gold-text mb-10">Client Reviews</h2>
      <div className="grid md:grid-cols-3 gap-6">
        {reviews.map((r,i)=>(
          <motion.div key={i} initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}}
            transition={{delay:i*0.1}} className="gold-card p-6 relative shine">
            <div className="text-gold-light">{"⭐️".repeat(r.stars)}</div>
            <p className="mt-3 text-gold/90 italic">&ldquo;{r.text}&rdquo;</p>
            <div className="mt-4 text-gold/70 text-sm">— {r.name}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
