import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import { motion } from "framer-motion";
import { Award, CheckCircle2, ShieldCheck, Zap, Globe, Clock, Heart, Users, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function About() {
  const stats = [
    { label: "Years of Experience", value: "28+", icon: Clock },
    { label: "Happy Users", value: "9800+", icon: Users },
    { label: "Quality Certifications", value: "10+", icon: Award },
    { label: "Satisfaction Guarantee", value: "100%", icon: Heart },
  ];

  return (
    <div className="bg-white min-h-screen">
      <Navbar />
      
      <PageHeader 
        title="About Intercorp" 
        description="A legacy of 28+ years in health, nutrition, and hygiene solutions, delivering world-class care from military camps to everyday kitchens."
        image="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=2000"
      />

      {/* Legacy Section */}
      <section className="py-24 bg-slate-50 overflow-hidden">
        <div className="container px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-sm font-bold mb-6">
                <ShieldCheck className="h-4 w-4" />
                <span>Our Legacy</span>
              </div>
              <h2 className="text-4xl font-display font-bold text-slate-900 mb-8 leading-tight">
                28 Years of Trusted Hygiene & Nutrition Solutions
              </h2>
              <div className="prose prose-slate prose-lg max-w-none text-slate-600 space-y-6">
                <p>
                  The Intercorp legacy is built on a foundation of excellence in health, nutrition, and hygiene. With over 28 years of experience, we have consistently delivered field-proven solutions that perform where it matters most.
                </p>
                <p>
                  From military camps to everyday kitchens, Intercorp’s hygiene and nutrition solutions are built to exceed expectations. We take pride in our world-class care, ensuring every product is crafted with the highest standards of safety and efficacy.
                </p>
                <div className="p-6 bg-white rounded-2xl border-l-4 border-blue-600 shadow-sm italic text-slate-800">
                  "Every product is cruelty-free, never tested on animals, and proudly made in India — backed by Intercorp’s promise of 100% satisfaction."
                </div>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="absolute -inset-4 bg-blue-600/10 rounded-3xl -rotate-2 blur-2xl"></div>
              <img 
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=1000" 
                alt="Intercorp Team" 
                className="relative rounded-3xl shadow-2xl border-4 border-white"
              />
              <div className="absolute -bottom-8 -right-8 bg-white p-8 rounded-2xl shadow-xl border border-slate-100 hidden sm:block">
                <div className="text-4xl font-black text-blue-600 mb-1">28+</div>
                <div className="text-sm font-bold text-slate-500 uppercase tracking-widest">Years of Excellence</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20">
        <div className="container px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="text-center p-8 rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-md transition-all group"
              >
                <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                  <stat.icon className="h-8 w-8 text-blue-600" />
                </div>
                <div className="text-3xl font-black text-slate-900 mb-2">{stat.value}</div>
                <div className="text-sm font-bold text-slate-500 uppercase tracking-widest">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="py-24 bg-slate-900 text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-blue-600/10 blur-3xl rounded-full translate-x-1/2"></div>
        <div className="container px-4 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-4xl font-display font-bold mb-6">Built for Performance</h2>
            <p className="text-xl text-slate-400">
              Our products are trusted in the most demanding environments, from high-altitude military field use to sterile healthcare facilities.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-10 rounded-[2.5rem] bg-white/5 border border-white/10 backdrop-blur-sm">
              <Shield className="h-12 w-12 text-blue-400 mb-8" />
              <h3 className="text-2xl font-bold mb-4">Certified Quality</h3>
              <p className="text-slate-400 leading-relaxed">
                Backed by certifications from FSSAI, ISO, HACCP, GMP, and HALAL, ensuring absolute safety and compliance.
              </p>
            </div>
            <div className="p-10 rounded-[2.5rem] bg-white/5 border border-white/10 backdrop-blur-sm">
              <Globe className="h-12 w-12 text-blue-400 mb-8" />
              <h3 className="text-2xl font-bold mb-4">Eco-Friendly</h3>
              <p className="text-slate-400 leading-relaxed">
                We are committed to eco-friendly, sulphonate-free, and cruelty-free formulas that protect both your family and the planet.
              </p>
            </div>
            <div className="p-10 rounded-[2.5rem] bg-white/5 border border-white/10 backdrop-blur-sm">
              <Zap className="h-12 w-12 text-blue-400 mb-8" />
              <h3 className="text-2xl font-bold mb-4">India's Pride</h3>
              <p className="text-slate-400 leading-relaxed">
                Proudly made in India, our solutions are designed to address regional challenges with global standards of performance.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="container px-4">
          <div className="max-w-4xl mx-auto p-12 bg-gradient-to-br from-blue-700 to-blue-600 rounded-[3rem] text-white text-center shadow-2xl shadow-blue-500/30">
            <h2 className="text-3xl font-display font-bold mb-6">Experience the Intercorp Promise</h2>
            <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto">
              Join thousands of families and professional teams who trust Intercorp for their hygiene and nutritional needs.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/contact">
                <Button size="lg" className="bg-white text-blue-700 hover:bg-blue-50 rounded-full px-10 h-14 font-black text-lg">
                  Partner With Us
                </Button>
              </Link>
              <Link href="/consumer-products">
                <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10 rounded-full px-10 h-14 font-black text-lg">
                  Explore Products
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
