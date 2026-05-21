"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import type { Service } from "@/lib/db";

const EMPTY = { slug:"", title:"", features:"", price:"", image:"/assets/svc-photo.jpg", phone:"+919328017726", email:"rvrathod4567@gmail.com", sort_order:0 };

export default function AdminClient({ initialServices, email }: { initialServices: Service[]; email: string }) {
  const [services, setServices] = useState<Service[]>(initialServices);
  const [editing, setEditing] = useState<any|null>(null);
  const [creating, setCreating] = useState(false);
  const router = useRouter();

  async function logout(){ await fetch("/api/auth/logout",{method:"POST"}); router.push("/admin/login"); }

  async function save(data:any){
    const isNew = !data.id;
    const url = isNew ? "/api/services" : `/api/services/${data.id}`;
    const method = isNew ? "POST" : "PUT";
    const r = await fetch(url,{method,headers:{"Content-Type":"application/json"},body:JSON.stringify(data)});
    if (!r.ok) return alert("Save failed");
    const saved = await r.json();
    saved.features = Array.isArray(saved.features) ? saved.features : JSON.parse(saved.features||"[]");
    setServices(s => isNew ? [...s, saved] : s.map(x=>x.id===saved.id?saved:x));
    setEditing(null); setCreating(false);
    router.refresh();
  }

  async function del(id:number){
    if (!confirm("Delete this service?")) return;
    const r = await fetch(`/api/services/${id}`,{method:"DELETE"});
    if (r.ok) { setServices(s=>s.filter(x=>x.id!==id)); router.refresh(); }
  }

  return (
    <div className="min-h-screen bg-ink-grad">
      <div className="max-w-6xl mx-auto px-6 py-10">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <Image src="/assets/logo.png" alt="" width={48} height={48} className="rounded-full shadow-gold"/>
            <div>
              <div className="gold-text text-2xl font-bold tracking-widest">Admin Panel</div>
              <div className="text-gold/70 text-xs">{email}</div>
            </div>
          </div>
          <div className="flex gap-3">
            <button onClick={()=>setCreating(true)} className="px-4 py-2 rounded-lg bg-gold-grad text-black font-semibold shadow-gold">+ New</button>
            <button onClick={logout} className="px-4 py-2 rounded-lg gold-border text-gold hover:bg-gold/10">Logout</button>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {services.map(s=>(
            <div key={s.id} className="gold-card p-5">
              <div className="flex justify-between items-start">
                <div>
                  <div className="text-gold-light font-bold text-lg">{s.title}</div>
                  <div className="text-gold/60 text-xs">{s.slug}</div>
                </div>
                <div className="text-gold">{s.price}</div>
              </div>
              <ul className="mt-2 text-gold/80 text-sm">{s.features.map(f=><li key={f}>• {f}</li>)}</ul>
              <div className="mt-3 flex gap-2">
                <button onClick={()=>setEditing({...s, features: s.features.join("\n")})} className="px-3 py-1.5 rounded gold-border text-gold text-sm hover:bg-gold/10">Edit</button>
                <button onClick={()=>del(s.id)} className="px-3 py-1.5 rounded border border-red-500/40 text-red-400 text-sm hover:bg-red-500/10">Delete</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {(editing||creating) && (
          <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div initial={{scale:.9,y:20}} animate={{scale:1,y:0}} exit={{scale:.9,y:20}}
              className="gold-card p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto">
              <h3 className="gold-text text-xl font-bold mb-4">{editing?.id?"Edit Service":"New Service"}</h3>
              <ServiceForm initial={editing || EMPTY} onCancel={()=>{setEditing(null);setCreating(false);}} onSave={save}/>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function ServiceForm({ initial, onSave, onCancel }:{initial:any,onSave:(d:any)=>void,onCancel:()=>void}){
  const [data,setData] = useState<any>(initial);
  const fld = "w-full bg-black/60 gold-border rounded-lg px-3 py-2 mb-3 text-gold-light outline-none focus:shadow-gold";
  return (
    <form onSubmit={e=>{e.preventDefault();onSave(data);}}>
      <label className="text-gold/70 text-xs">Slug</label>
      <input className={fld} required value={data.slug} onChange={e=>setData({...data,slug:e.target.value})}/>
      <label className="text-gold/70 text-xs">Title</label>
      <input className={fld} required value={data.title} onChange={e=>setData({...data,title:e.target.value})}/>
      <label className="text-gold/70 text-xs">Features (one per line)</label>
      <textarea className={fld} rows={4} value={data.features} onChange={e=>setData({...data,features:e.target.value})}/>
      <label className="text-gold/70 text-xs">Price</label>
      <input className={fld} value={data.price} onChange={e=>setData({...data,price:e.target.value})}/>
      <label className="text-gold/70 text-xs">Image path</label>
      <input className={fld} value={data.image} onChange={e=>setData({...data,image:e.target.value})}/>
      <label className="text-gold/70 text-xs">Phone</label>
      <input className={fld} value={data.phone} onChange={e=>setData({...data,phone:e.target.value})}/>
      <label className="text-gold/70 text-xs">Email</label>
      <input className={fld} value={data.email} onChange={e=>setData({...data,email:e.target.value})}/>
      <label className="text-gold/70 text-xs">Sort order</label>
      <input type="number" className={fld} value={data.sort_order} onChange={e=>setData({...data,sort_order:Number(e.target.value)})}/>
      <div className="flex gap-3 mt-4">
        <button type="submit" className="flex-1 py-2 rounded bg-gold-grad text-black font-semibold">Save</button>
        <button type="button" onClick={onCancel} className="flex-1 py-2 rounded gold-border text-gold">Cancel</button>
      </div>
    </form>
  );
}
