"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { CONTACT } from "@/lib/contact";
import { Phone, Mail } from "lucide-react";

function InfoBox({icon:Icon,label,value,href}:{icon:any,label:string,value:string,href:string}){
  return (
    <motion.a href={href} target="_blank" rel="noopener noreferrer"
      whileHover={{scale:1.04}}
      className="relative gold-card shine p-5 flex items-center gap-4 hover:animate-glow">
      <div className="p-3 rounded-full bg-gold-grad text-black"><Icon size={22}/></div>
      <div>
        <div className="text-gold/60 text-xs uppercase tracking-widest">{label}</div>
        <div className="text-gold-light font-semibold break-all">{value}</div>
      </div>
    </motion.a>
  );
}

function QR({src,label,url}:{src:string,label:string,url:string}){
  return (
    <motion.div whileHover={{scale:1.05}} className="gold-card shine p-5 text-center">
      <div className="bg-white p-3 rounded-xl shadow-gold inline-block animate-glow">
        <Image src={src} alt={label} width={170} height={170}/>
      </div>
      <div className="mt-3 text-gold-light font-semibold">{label}</div>
      <div className="text-gold/60 text-xs mt-1 break-all">{url}</div>
      <div className="mt-2 text-xs text-gold tracking-widest">📲 SCAN ME</div>
    </motion.div>
  );
}

export default function Contact() {
  return (
    <section id="contact" className="max-w-7xl mx-auto px-6 py-20">
      <h2 className="text-center text-3xl md:text-4xl font-bold gold-text mb-3">Get In Touch</h2>
      <p className="text-center text-gold/70 mb-12">Use email/mobile, or scan a QR code.</p>

      <div className="grid md:grid-cols-2 gap-5 mb-12 max-w-3xl mx-auto">
        <InfoBox icon={Phone} label="Mobile" value={CONTACT.phoneDisplay} href={`tel:${CONTACT.phone}`}/>
        <InfoBox icon={Mail} label="Email" value={CONTACT.email} href={`mailto:${CONTACT.email}`}/>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <QR src="/qr/instagram.png" label="Instagram" url={CONTACT.instagramUrl}/>
        <QR src="/qr/whatsapp.png" label="WhatsApp" url={CONTACT.whatsappUrl}/>
        <QR src="/qr/facebook.png" label="Facebook" url={CONTACT.facebookUrl}/>
      </div>
    </section>
  );
}
