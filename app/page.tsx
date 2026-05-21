import { sql, type Service } from "@/lib/db";
import { getSession } from "@/lib/auth";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import ServicesGrid from "@/components/ServicesGrid";
import Portfolio from "@/components/Portfolio";
import WhyUs from "@/components/WhyUs";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export const dynamic = "force-dynamic";

async function loadServices(): Promise<Service[]> {
  try {
    const rows = await sql`SELECT * FROM services ORDER BY sort_order ASC, id ASC` as any[];
    return rows.map(r => ({ ...r, features: Array.isArray(r.features) ? r.features : JSON.parse(r.features || "[]") }));
  } catch { return []; }
}

export default async function Home() {
  const [services, session] = await Promise.all([loadServices(), getSession()]);
  const isAdmin = !!session;
  return (
    <>
      <Header isAdmin={isAdmin}/>
      <Hero/>
      <About/>
      <ServicesGrid services={services}/>
      <Portfolio/>
      <WhyUs/>
      <Testimonials/>
      <Contact/>
      <Footer/>
    </>
  );
}
