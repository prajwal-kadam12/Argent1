import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import { motion, AnimatePresence } from "framer-motion";
import { Activity, ShieldCheck, Zap, Droplets, CheckCircle2, Award, Beaker, Globe, Clock, ChevronRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

const ADVANTAGES = [
  "Improved Feed Conversion Ratio (FCR)",
  "Enhanced immune response",
  "Superior egg shell quality",
  "Reduced mortality rates",
  "Advanced enzyme stability",
  "Precision vitamin delivery",
  "Toxin neutralization",
  "Consistent growth patterns"
];

const DIFFERENCES = [
  { icon: Beaker, title: "Precision Manufacturing", desc: "28 years of manufacturing expertise" },
  { icon: Globe, title: "Microencapsulation Tech", desc: "Heat-stable vitamin & enzyme delivery" },
  { icon: Zap, title: "Custom Formulations", desc: "Tailored for regional poultry needs" },
  { icon: ShieldCheck, title: "Global Compliance", desc: "ISO 22000 & WHO-FAO standards" },
  { icon: Award, title: "Bio-Availability", desc: "Maximum nutrient absorption efficiency" },
  { icon: Clock, title: "Supply Reliability", desc: "Dependable nationwide distribution" }
];

export default function PoultryNutrition() {
  const products = [
    { name: "ULTRAMIX Poultry", usage: "Vitamins A, D3, E + B-Complex", rate: "1kg/50MT", packing: "25kg Bag" },
    { name: "ImmunoBoost Forte", usage: "High-concentration Zn & Se", rate: "500g/100MT", packing: "10kg Drum" },
    { name: "EnzymePlus Max", usage: "Multi-enzyme digestive blend", rate: "1kg/20MT", packing: "25kg Bag" },
    { name: "ToxinBind Pro", usage: "Mineral-based toxin binder", rate: "1kg/MT", packing: "50kg Bag" }
  ];

  return (
    <div className="bg-white min-h-screen">
      <Navbar />
      <PageHeader 
        title="Poultry Nutrition"
        description="Precision micronutrient solutions for optimized growth and peak egg production."
        image="https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?auto=format&fit=crop&q=80&w=2000"
      />

      <section className="py-20 bg-slate-50">
        <div className="container px-4">
          <AnimatePresence mode="wait">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-16"
            >
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-sm font-bold mb-6">
                    <CheckCircle2 className="h-4 w-4" />
                    <span>The Need</span>
                  </div>
                  <h2 className="text-3xl font-display font-bold text-slate-900 mb-6">
                    What is Poultry Feed Fortification?
                  </h2>
                  <div className="prose prose-slate max-w-none text-slate-600 space-y-4">
                    <p>
                      Feed fortification is the critical process of adding essential micronutrients—vitamins, minerals, and enzymes—to base poultry feed to ensure a complete nutritional profile.
                    </p>
                    <p>
                      Modern poultry genetics require precise nutrient ratios that natural grains often lack. Fortification compensates for these gaps, addressing the high metabolic requirements of broilers and layers.
                    </p>
                    <p className="font-semibold text-slate-900 italic">
                      Consistent fortification ensures uniform growth and maximizes profitability in commercial poultry operations.
                    </p>
                  </div>
                </div>
                <div className="bg-white p-8 rounded-2xl border shadow-xl">
                  <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                    <Award className="text-blue-600" />
                    Key Advantages
                  </h3>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {ADVANTAGES.map((adv, idx) => (
                      <div key={idx} className="flex gap-3 text-sm text-slate-600">
                        <CheckCircle2 className="h-5 w-5 text-green-500 shrink-0" />
                        <span>{adv}</span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-8 p-4 bg-blue-600 rounded-xl text-white">
                    <h4 className="font-bold mb-2">Why Fortification is Needed?</h4>
                    <p className="text-sm opacity-90">
                      High metabolic rates and environmental stressors make baseline nutrition insufficient. Precision fortification ensures every bird reaches its genetic potential.
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-8">
                <div className="text-center">
                  <h2 className="text-3xl font-display font-bold text-slate-900">Featured Products</h2>
                </div>
                <div className="grid md:grid-cols-2 gap-8">
                  {products.map((product, idx) => (
                    <Card key={idx} className="overflow-hidden border-2 hover:border-blue-500 transition-colors">
                      <CardContent className="p-0">
                        <div className="grid sm:grid-cols-3">
                          <div className="bg-slate-100 flex items-center justify-center p-8">
                            <Beaker className="h-12 w-12 text-blue-600" />
                          </div>
                          <div className="col-span-2 p-8 space-y-4">
                            <h3 className="text-2xl font-bold text-slate-900">{product.name}</h3>
                            <div className="space-y-2 text-sm text-slate-600">
                              <p><span className="font-bold text-slate-900">Usage:</span> {product.usage}</p>
                              <p><span className="font-bold text-slate-900">Rate:</span> {product.rate}</p>
                              <p><span className="font-bold text-slate-900">Packing:</span> {product.packing}</p>
                            </div>
                            <Link href="/contact">
                              <Button variant="outline" className="w-full mt-4">Enquire Now</Button>
                            </Link>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>

              <div className="space-y-12">
                <div className="text-center">
                  <h2 className="text-3xl font-display font-bold text-slate-900">What Makes Us Different</h2>
                </div>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {DIFFERENCES.map((diff, idx) => (
                    <div key={idx} className="p-6 bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                      <diff.icon className="h-10 w-10 text-blue-600 mb-4" />
                      <h4 className="font-bold text-slate-900 mb-2">{diff.title}</h4>
                      <p className="text-sm text-slate-600">{diff.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="py-12 border-t text-center">
                <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-8">Our Certifications</h3>
                <div className="flex flex-wrap justify-center gap-8 opacity-50 grayscale hover:grayscale-0 transition-all">
                  {["FSSAI", "ISO", "HACCP", "GMP", "HALAL", "KOSHER"].map((cert) => (
                    <span key={cert} className="text-xl font-bold text-slate-400">{cert}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      <Footer />
    </div>
  );
}
