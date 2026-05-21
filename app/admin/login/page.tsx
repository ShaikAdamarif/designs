"use client";
import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

export default function LoginPage() {
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [err,setErr] = useState("");
  const [loading,setLoading] = useState(false);
  const router = useRouter();

  async function submit(e: React.FormEvent) {
    e.preventDefault(); setErr(""); setLoading(true);
    const r = await fetch("/api/auth/login",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email,password})});
    setLoading(false);
    if (!r.ok) { const j = await r.json().catch(()=>({error:"Login failed"})); setErr(j.error||"Login failed"); return; }
    router.push("/admin");
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-ink-grad">
      <motion.form onSubmit={submit} initial={{opacity:0,y:20}} animate={{opacity:1,y:0}}
        className="gold-card shine p-8 w-full max-w-md">
        <div className="flex flex-col items-center mb-6">
          <Image src="/assets/logo.png" alt="logo" width={80} height={80} className="rounded-full shadow-gold"/>
          <h1 className="mt-3 gold-text text-2xl font-bold tracking-widest">Admin Login</h1>
        </div>
        <label className="block text-gold/80 text-sm mb-1">Email</label>
        <input type="email" required value={email} onChange={e=>setEmail(e.target.value)}
          className="w-full bg-black/60 gold-border rounded-lg px-3 py-2 mb-4 text-gold-light outline-none focus:shadow-gold"/>
        <label className="block text-gold/80 text-sm mb-1">Password</label>
        <input type="password" required value={password} onChange={e=>setPassword(e.target.value)}
          className="w-full bg-black/60 gold-border rounded-lg px-3 py-2 mb-4 text-gold-light outline-none focus:shadow-gold"/>
        {err && <div className="text-red-400 text-sm mb-3">{err}</div>}
        <button disabled={loading} className="w-full py-3 rounded-lg bg-gold-grad text-black font-semibold shadow-gold hover:shadow-goldStrong transition disabled:opacity-60">
          {loading? "Signing in…" : "Sign In"}
        </button>
      </motion.form>
    </div>
  );
}
