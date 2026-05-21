"use client";
import { motion } from "framer-motion";
export default function About() {
  return (
    <section id="about" className="max-w-5xl mx-auto px-6 py-20 text-center">
      <motion.h2 initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}}
        className="text-3xl md:text-4xl font-bold gold-text mb-6">About Me</motion.h2>
      <motion.p initial={{opacity:0}} whileInView={{opacity:1}} viewport={{once:true}}
        className="text-gold/80 text-lg leading-relaxed">
        Hello! I&apos;m <span className="text-gold-light font-semibold">Vivek</span>, a creative editor and designer
        passionate about making professional and eye-catching designs. I provide high quality photo editing,
        thumbnails, logos, business cards, special occasion cards, and customized creative designs for personal
        and business use.
      </motion.p>
    </section>
  );
}
