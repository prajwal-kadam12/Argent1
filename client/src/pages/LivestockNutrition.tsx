import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import { motion, AnimatePresence } from "framer-motion";
import { Activity, ShieldCheck, Zap, Droplets, CheckCircle2, Award, Beaker, Globe, Clock, ChevronRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

const ADVANTAGES = [
  "Significant enhancement in milk yield",
  "Improved fat and SNF content",
  "Superior skeletal health",
  "Higher conception rates",
  "Metabolic disorder prevention",
  "Chelated mineral absorption",
  "Bypass protein efficiency",
  "Balanced electrolyte delivery"
];

const DIFFERENCES = [
  { icon: Beaker, title: "Chelated Mineral Tech", desc: "Superior bioavailability and absorption" },
  { icon: Globe, title: "Ruminant Specialist", desc: "Optimized for bovine and caprine health" },
  { icon: Zap, title: "Custom Solutions", desc: "Formulated for regional soil deficiencies" },
  { icon: ShieldCheck, title: "Safety Assured", desc: "Strict ISO and FSSAI compliance" },
  { icon: Award, title: "Stable Formulations", desc: "Retains potency in harsh climates" },
  { icon: Clock, title: "Reliable Logistics", desc: "Consistent supply for large-scale dairies" }
];

export default function LivestockNutrition() {
  const products = [
    { name: "MilkBoost Plus", usage: "Dairy cattle yield enhancement", rate: "2kg/MT", packing: "25kg Bag" },
    { name: "MineralMix Forte", usage: "Chelated trace minerals", rate: "1kg/MT", packing: "25kg Bag" },
    { name: "MetaGuard Livestock", usage: "Metabolic support premix", rate: "1kg/MT", packing: "10kg Drum" },
    { name: "ReproMax", usage: "Reproductive health formula", rate: "500g/MT", packing: "5kg Bag" }
  ];

  return (
    <div className="bg-white min-h-screen">
      <Navbar />
      <PageHeader 
        title="Livestock Nutrition"
        description="Peak productivity and holistic health solutions for cattle and sheep."
        image="https://images.unsplash.com/photo-1516467508483-a7212febe31a?auto=format&fit=crop&q=80&w=2000"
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
                    Livestock Feed Fortification
                  </h2>
                  <div className="prose prose-slate max-w-none text-slate-600 space-y-4">
                    <p>
                      For high-performance livestock, fortification involves enriching diets with chelated minerals and metabolic catalysts that natural fodder cannot provide.
                    </p>
                    <p>
                      Dairy cattle and small ruminants face metabolic challenges during peak production cycles. Precision fortification supports body condition while maximizing yield and fertility.
                    </p>
                    <p className="font-semibold text-slate-900 italic">
                      Addressing regional soil deficiencies through fortified feed is the foundation of modern sustainable livestock farming.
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
                      Deficiencies lead to metabolic disorders and poor milk quality. Fortification ensures consistent SNF and fat levels regardless of seasonal variations.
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
