import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, CheckCircle2, ShieldCheck, Zap, Globe, Clock, Award, ChevronRight, Beaker } from "lucide-react";
import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { type Product } from "@shared/schema";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link, useSearch } from "wouter";

const SUBTYPES = [
  "Edible Oil",
  "Milk & Dairy",
  "Rice / FRK",
  "Flour",
  "Salt",
  "Bread, Biscuit & Bakery",
  "Breakfast Cereals"
];

const ADVANTAGES = [
  "Longer lasting premix due to Microencapsulation Technology",
  "Controlled nutrient release",
  "Assured nutrient delivery",
  "Cost-effective fortification",
  "100% Vegetarian",
  "Assured & consistent quality (COA available)",
  "Safe materials (SDS available)",
  "Brand trust through Fortified Logo"
];

const DIFFERENCES = [
  { icon: Beaker, title: "Cutting-edge Microencapsulation Technology", desc: "Superior stability and bioavailability" },
  { icon: Globe, title: "Nitrogen-based longer shelf life", desc: "Preserving freshness and potency" },
  { icon: Zap, title: "Customizable solutions", desc: "Tailored to your specific requirements" },
  { icon: ShieldCheck, title: "WHO-FAO & FSSAI compliance", desc: "Meeting global safety standards" },
  { icon: Award, title: "100% Vegetarian", desc: "Sourced from pure vegetarian origins" },
  { icon: Clock, title: "On-time delivery", desc: "Reliable supply chain management" }
];

export default function HumanNutrition() {
  const searchParams = new URLSearchParams(useSearch());
  const subtypeFromUrl = searchParams.get("subtype");
  const [activeSubtype, setActiveSubtype] = useState(subtypeFromUrl || SUBTYPES[0]);

  useEffect(() => {
    if (subtypeFromUrl && subtypeFromUrl !== activeSubtype) {
      setActiveSubtype(subtypeFromUrl);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [subtypeFromUrl]);

  const { data: products } = useQuery<Product[]>({
    queryKey: ["/api/products"],
  });

  const filteredProducts = products?.filter(p => p.name.includes(activeSubtype)) || [];

  return (
    <div className="bg-white min-h-screen">
      <Navbar />
      
      <PageHeader 
        title={`${activeSubtype} Fortification`} 
        description={`Pioneering solutions for ${activeSubtype.toLowerCase()} fortification to enhance global health.`}
        image="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&q=80&w=2000"
      />

      <section className="py-20 bg-slate-50">
        <div className="container px-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSubtype}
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
                    Fortification in {activeSubtype}
                  </h2>
                  <div className="prose prose-slate max-w-none text-slate-600 space-y-4">
                    <p>
                      India is the largest producer of milk in the world with 146.3 million tonnes of production and per capita availability of 322 GM/day.
                    </p>
                    <p>
                      Fortification of milk with Vitamin A and Vitamin D is required in India because of the widespread deficiencies present in the population. A National Nutrition Monitoring Bureau (NNMB) survey and a Report of the expert group of ICMR in 2012 stated that India has very high burden of Vitamin A and D deficiencies, amongst both young children and adults particularly in urban areas who are physically less active and have limited exposure to sunlight.
                    </p>
                    <p className="font-semibold text-slate-900 italic">
                      Since milk is consumed by all, its fortification with micronutrients is a good strategy to address micronutrient malnutrition. (FSSAI)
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
                    <h4 className="font-bold mb-2">Advantages of Fortification with Ultramix</h4>
                    <p className="text-sm opacity-90">
                      Our proprietary Ultramix blend ensures maximum stability, superior bioavailability, and seamless integration into your production process without altering taste or appearance.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-slate-900 rounded-3xl p-12 text-white">
                <div className="text-center mb-12">
                  <h2 className="text-3xl font-display font-bold mb-4">Fortification Process</h2>
                  <p className="text-slate-400">Streamlined integration for consistent quality</p>
                </div>
                <div className="grid md:grid-cols-2 gap-12">
                  <div className="space-y-8">
                    <h3 className="text-xl font-bold flex items-center gap-2 text-blue-400">
                      <span className="w-8 h-8 rounded-full bg-blue-400/20 flex items-center justify-center text-sm">1</span>
                      Liquid Product Process
                    </h3>
                    <div className="space-y-4">
                      {["Premix mixed with aliquot", "Homogenization", "Added to bulk product", "Final packaging"].map((step, idx) => (
                        <div key={idx} className="flex items-center gap-4 p-4 bg-white/5 rounded-xl border border-white/10">
                          <ChevronRight className="text-blue-400" />
                          <span>{step}</span>
                        </div>
                      ))}
                    </div>
                    <Button className="w-full bg-blue-600 hover:bg-blue-700">
                      Watch Fortification Process
                    </Button>
                  </div>
                  <div className="space-y-8">
                    <h3 className="text-xl font-bold flex items-center gap-2 text-green-400">
                      <span className="w-8 h-8 rounded-full bg-green-400/20 flex items-center justify-center text-sm">2</span>
                      Dried Product Process
                    </h3>
                    <div className="p-6 bg-white/5 rounded-2xl border border-white/10 space-y-4">
                      <div className="flex items-center gap-4">
                        <Clock className="text-green-400" />
                        <p>Operating temperature: <span className="text-green-400 font-bold">40–45°C</span></p>
                      </div>
                      <div className="flex items-center gap-4">
                        <ShieldCheck className="text-green-400" />
                        <p>Homogenization is <span className="text-green-400 font-bold">not required</span></p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-8">
                <div className="text-center">
                  <h2 className="text-3xl font-display font-bold text-slate-900">Featured Products</h2>
                </div>
                <div className="grid md:grid-cols-2 gap-8">
                  {filteredProducts.map((product) => (
                    <Card key={product.id} className="overflow-hidden border-2 hover:border-blue-500 transition-colors">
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
                <div className="text-center p-6 bg-blue-50 rounded-2xl border border-blue-100">
                  <p className="text-blue-800 font-semibold">
                    For customized specifications and packing – <Link href="/contact" className="underline font-bold">contact us</Link>.
                  </p>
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
