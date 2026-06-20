import Link from "next/link";
import HeroCarousel from "@/components/HeroCarousel";
import { Shield, Scale, Landmark, Check, Building2, Laptop, ArrowRight, HeartPulse, TrainFront, ShieldCheck, Globe, Sun, TrendingUp, Users, Shuffle, Activity, Plane, Compass, Network, Sparkles, Leaf, PieChart, Lock, Briefcase, Map } from "lucide-react";

export default function Home() {
  return (
    <main className="flex-grow flex flex-col">
      {/* Hero Carousel Section */}
      <HeroCarousel />

      {/* Credibility Strip - Sleek Dark Investora Style */}
      <section className="bg-brand-charcoal border-b border-white/5 relative z-30 shadow-2xl">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-white/5">
            {[
              { val: "2.9M+", label: "Annual Visitors" },
              { val: "€3.2B", label: "Tourism Economy" },
              { val: "EU", label: "Member State" },
              { val: "Prime Hub", label: "Mediterranean Investment" }
            ].map((stat, idx) => (
              <div key={idx} className="py-12 lg:py-16 px-6 text-center group hover:bg-brand-navy/30 transition-colors duration-500">
                <span className="block text-4xl lg:text-5xl font-heading tracking-tight text-white mb-3 group-hover:-translate-y-1 transition-transform duration-500">{stat.val}</span>
                <span className="block text-[10px] tracking-[0.2em] uppercase text-brand-gold font-medium">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 1 — Investment Philosophy */}
      <section className="py-32 bg-white overflow-hidden text-brand-navy">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-20 items-center">
            {/* Left Content */}
            <div className="lg:w-1/2 space-y-14">
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <span className="h-px w-12 bg-brand-gold" />
                  <span className="text-brand-gold text-xs tracking-[0.4em] uppercase font-body font-medium">Investment Philosophy</span>
                </div>
                <h2 className="text-4xl md:text-6xl font-heading tracking-tight text-brand-navy leading-tight">
                  Structured Investments. <br />
                  Real Assets. <span className="text-brand-gold italic text-3xl md:text-5xl block mt-2">Enduring Legacy.</span>
                </h2>
                <p className="text-slate-500 font-body text-lg leading-relaxed max-w-xl">
                  We believe sophisticated investors seek more than isolated transactions.
                </p>
              </div>

              <div className="bg-slate-50 border border-slate-100 p-8 md:p-10 shadow-sm relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-brand-gold/5 rounded-full blur-2xl -mr-10 -mt-10" />
                <h4 className="text-brand-gold font-body tracking-[0.2em] uppercase text-[10px] font-bold mb-8">They Seek:</h4>
                <div className="flex flex-col sm:flex-row gap-8 justify-between relative z-10">
                  {[
                    { title: "Resilient Structures", icon: Shield },
                    { title: "Disciplined Execution", icon: Scale },
                    { title: "Enduring Value Creation", icon: Landmark }
                  ].map((item, idx) => (
                    <div key={idx} className="flex flex-col items-start space-y-5 flex-1 group/item">
                      <div className="h-14 w-14 bg-white border border-slate-200 flex items-center justify-center group-hover/item:bg-brand-gold group-hover/item:border-brand-gold transition-all duration-500 shadow-sm rounded-sm">
                        <item.icon size={22} strokeWidth={1.5} className="text-brand-navy group-hover/item:text-white transition-colors" />
                      </div>
                      <span className="text-brand-navy font-body font-bold text-[13px] tracking-tight leading-snug">{item.title}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Content - Structured Card */}
            <div className="lg:w-1/2 relative w-full">
              <div className="absolute -top-10 -right-10 w-64 h-64 bg-brand-gold/10 rounded-full blur-3xl -z-10" />
              <div className="bg-brand-navy p-10 md:p-16 shadow-2xl relative text-white overflow-hidden group border-t-2 border-brand-gold">
                <div className="absolute inset-0 opacity-5 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] pointer-events-none" />
                <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform duration-700 pointer-events-none">
                  <span className="text-9xl font-heading text-white">01</span>
                </div>
                
                <div className="space-y-10 relative z-10">
                  <div className="space-y-4">
                    <h3 className="text-2xl md:text-3xl font-heading tracking-tight text-white">Structured Multi-Revenue</h3>
                    <p className="text-brand-grey font-body text-sm leading-relaxed max-w-md">
                      Realty Legacy Capital develops and structures multi-revenue investment opportunities designed to combine:
                    </p>
                  </div>

                  <ul className="space-y-5">
                    {[
                      { t: "Capital Preservation" },
                      { t: "Long-term Appreciation" },
                      { t: "Operational Resilience" }
                    ].map((point, idx) => (
                      <li key={idx} className="flex items-center space-x-4 border-b border-white/5 pb-4 last:border-0 last:pb-0 group/li">
                        <div className="h-8 w-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center shrink-0 group-hover/li:bg-brand-gold group-hover/li:border-brand-gold transition-all duration-300">
                          <Check size={14} className="text-brand-gold group-hover/li:text-brand-navy transition-colors" />
                        </div>
                        <span className="block text-white text-sm tracking-wide font-medium">{point.t}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-8 border-t border-brand-gold/20 text-left">
                    <p className="text-brand-sand text-xs font-body italic leading-relaxed">
                      &quot;Our approach integrates institutional discipline with deep regional insight across Malta and Southern Europe.&quot;
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2 — Investment Drivers */}
      <section className="py-32 bg-slate-50 border-y border-slate-100">
        <div className="container mx-auto px-6">
          <div className="flex flex-col-reverse lg:flex-row gap-20 items-center">
            
            {/* Left: Macro Fundamentals & Growth Themes (Swapped from right) */}
            <div className="lg:w-1/2 w-full">
              <div className="bg-brand-navy p-10 md:p-14 shadow-2xl relative overflow-hidden group rounded-sm">
                <div className="absolute top-0 left-0 w-64 h-64 bg-brand-gold/10 rounded-full blur-[80px] -ml-24 -mt-24 pointer-events-none" />
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/pinstriped-suit.png')] opacity-10 pointer-events-none" />
                
                <div className="relative z-10 space-y-12">
                  
                  {/* Fundamentals */}
                  <div className="space-y-8">
                    <h3 className="text-2xl font-heading text-white tracking-tight flex items-center space-x-4">
                      <span className="h-px w-8 bg-brand-gold" />
                      <span>Macro Fundamentals</span>
                    </h3>
                    <div className="space-y-6">
                      {[
                        { title: "Eurozone Stability", desc: "Operating within a fully integrated EU member state provides exceptional fiscal security and regulatory transparency." },
                        { title: "Safe Jurisdiction", desc: "Recognized consistently as one of Europe’s safest and most economically stable investment environments." },
                        { title: "International Hub", desc: "Supported by a highly skilled expatriate workforce and a rapidly growing international business community." },
                        { title: "Premium Demand", desc: "Experiencing a compounding, structural increase in demand for high-end real estate and luxury lifestyle assets." }
                      ].map((fundamental, idx) => (
                        <div key={idx} className="flex items-start space-x-5 text-white/90 group/fund">
                          <div className="h-7 w-7 rounded-full bg-brand-gold/10 flex items-center justify-center border border-brand-gold/30 shrink-0 mt-1 group-hover/fund:bg-brand-gold group-hover/fund:text-brand-navy transition-colors duration-300">
                            <span className="text-[10px] font-bold">0{idx + 1}</span>
                          </div>
                          <div className="space-y-1">
                            <span className="block text-[13px] text-brand-gold uppercase tracking-widest font-bold">{fundamental.title}</span>
                            <span className="block text-sm font-body font-normal opacity-70 leading-relaxed">{fundamental.desc}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Growth Themes */}
                  <div className="space-y-8 pt-8 border-t border-white/10">
                    <div className="space-y-2">
                      <h3 className="text-2xl font-heading text-white tracking-tight">Structural Growth Themes</h3>
                      <p className="text-brand-grey text-sm font-body pt-1">Capitalizing on sectors supported by inevitable global shifts:</p>
                    </div>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {[
                        { icon: Users, text: "Demographic Evolution" },
                        { icon: Laptop, text: "Digital Transformation" },
                        { icon: Plane, text: "Increased Mobility" },
                        { icon: Building2, text: "Premium Lifestyle Demand" },
                        { icon: Activity, text: "Resilient Infrastructure" }
                      ].map((theme, idx) => (
                        <div key={idx} className="flex items-center space-x-3 bg-white/5 border border-white/5 p-4 hover:border-brand-gold/30 transition-colors">
                          <theme.icon size={16} className="text-brand-gold" strokeWidth={1.5} />
                          <span className="text-white text-xs font-body tracking-wider font-medium">{theme.text}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Interactive List & Title (Swapped from left) */}
            <div className="lg:w-1/2 w-full space-y-12">
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <span className="text-brand-gold text-xs tracking-[0.4em] uppercase font-body font-medium">Investment Drivers</span>
                  <span className="h-px w-12 bg-brand-gold" />
                </div>
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading tracking-tight text-brand-navy leading-tight">
                  A Convergence of <br />
                  <span className="text-brand-gold italic">Stability & Growth.</span>
                </h2>
                <p className="text-slate-500 font-body text-lg leading-relaxed max-w-lg">
                  Malta represents a unique intersection of European regulatory certainty and high-yield potential, creating the optimal ecosystem to deploy and protect sophisticated capital.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { t: "Regulatory Stability", i: ShieldCheck, d: "Anchored by stringent European standards of law, governance, and financial compliance." },
                  { t: "International Connectivity", i: Globe, d: "Positioned as a strategic, highly accessible gateway between Europe, Africa, and the Middle East." },
                  { t: "Strong Tourism Demand", i: Sun, d: "Bolstered by record-breaking annual visitor numbers requiring premium accommodation." },
                  { t: "Long-Term Potential", i: TrendingUp, d: "Demonstrating consistent, long-term appreciation across strategically optimized real assets." }
                ].map((item, idx) => (
                  <div key={idx} className="bg-white p-8 border border-slate-200 hover:border-brand-gold/50 hover:shadow-2xl transition-all duration-500 group flex flex-col space-y-5 rounded-sm">
                    <div className="h-12 w-12 bg-slate-50 border border-slate-100 text-brand-navy flex items-center justify-center rounded-full group-hover:bg-brand-navy group-hover:text-brand-gold transition-colors duration-500 shadow-sm">
                      <item.i size={20} strokeWidth={1.5} />
                    </div>
                    <div className="space-y-2">
                      <h4 className="text-brand-navy font-heading font-bold text-lg group-hover:text-brand-gold transition-colors leading-snug">{item.t}</h4>
                      <p className="text-slate-500 text-xs leading-relaxed font-body">{item.d}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Section 3 — Strategic Investment Sectors */}
      <section className="py-32 bg-brand-charcoal overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-4xl mx-auto mb-20 space-y-6 text-white">
            <span className="text-brand-gold text-xs tracking-[0.4em] uppercase font-body font-medium">Strategic Investment Sectors</span>
            <h2 className="text-4xl md:text-5xl font-heading tracking-tight leading-tight">
              A Diversified Investment Platform Built on Real Assets <br className="hidden md:block" />
              <span className="text-brand-gold italic">& Long-Term Growth Sectors</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-6 gap-6 max-w-7xl mx-auto">
            {[
              { 
                icon: Building2,
                title: "Premium Real Estate", 
                desc: "Hospitality-led and mixed-use developments in prime Mediterranean locations designed for multi-layered revenue generation and long-term capital appreciation.",
                span: "xl:col-span-2"
              },
              { 
                icon: HeartPulse,
                title: "Health & Wellness", 
                desc: "Private healthcare infrastructure, wellness-focused developments, longevity concepts, and medical tourism opportunities aligned with rising global demand.",
                span: "xl:col-span-2"
              },
              { 
                icon: Laptop,
                title: "Technology & Digital", 
                desc: "Technology-enabled platforms, AI-aligned businesses, digital infrastructure, and scalable ventures positioned within future-focused economic sectors.",
                span: "xl:col-span-2"
              },
              { 
                icon: TrainFront,
                title: "Transport & Mobility", 
                desc: "Investments connected to logistics, regional connectivity, mobility solutions, and infrastructure supporting economic expansion throughout Southern Europe.",
                span: "md:col-span-1 xl:col-span-3"
              },
              { 
                icon: Globe,
                title: "Hospitality & Lifestyle", 
                desc: "Experience-led investments integrating accommodation, membership ecosystems, premium services, and destination-driven demand.",
                span: "md:col-span-1 xl:col-span-3"
              }
            ].map((sector) => (
              <div key={sector.title} className={`relative overflow-hidden group p-10 bg-brand-navy border border-white/5 hover:border-brand-gold/40 cursor-pointer transition-all duration-700 hover:shadow-[0_0_40px_rgba(201,161,91,0.1)] hover:-translate-y-2 flex flex-col justify-between ${sector.span}`}>
                {/* Massive Background Icon */}
                <div className="absolute -right-12 -bottom-12 text-brand-gold opacity-[0.03] group-hover:opacity-[0.08] group-hover:scale-125 group-hover:-rotate-12 transition-all duration-700 pointer-events-none select-none">
                  <sector.icon size={200} strokeWidth={0.5} />
                </div>

                {/* Foreground Content */}
                <div className="relative z-10 flex flex-col h-full">
                  <div className="mb-8 text-brand-gold group-hover:scale-110 group-hover:-translate-y-2 origin-left transition-transform duration-500">
                    <sector.icon size={40} strokeWidth={1} />
                  </div>
                  <h3 className="text-2xl font-heading tracking-tight text-white mb-4">{sector.title}</h3>
                  <p className="text-brand-grey text-sm font-body leading-relaxed grow">{sector.desc}</p>
                  
                  {/* Interactive Arrow Slide-in */}
                  <div className="mt-8 flex items-center space-x-2 text-brand-gold opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all duration-500">
                    <span className="text-[10px] tracking-widest uppercase font-bold">View Opportunities</span>
                    <ArrowRight size={14} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4 — Flagship Investment Platform */}
      <section className="py-32 bg-white overflow-hidden text-brand-navy">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
            
            {/* Left: Detailed Content (7 cols) */}
            <div className="lg:col-span-7 space-y-12">
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <span className="h-px w-12 bg-brand-gold" />
                  <span className="text-brand-gold text-xs tracking-[0.4em] uppercase font-body font-medium">Flagship Investment Platform</span>
                </div>
                <h2 className="text-4xl md:text-6xl font-heading tracking-tight text-brand-navy leading-tight">
                  Sliema, Malta — <br />
                  <span className="text-brand-gold italic">Flagship Hospitality & Lifestyle Asset</span>
                </h2>
                <p className="text-slate-600 font-body text-lg leading-relaxed max-w-2xl">
                  Our inaugural investment platform is a premium mixed-use development strategically positioned within Malta’s most established commercial and lifestyle district.
                </p>
              </div>

              {/* Revenue Streams - Blueprint Style */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  "Boutique Hotel",
                  "Rooftop Restaurant",
                  "Private Members Club",
                  "Office Suites",
                  "Conference Facilities",
                  "English Language School"
                ].map((stream, idx) => (
                  <div key={idx} className="flex items-center space-x-4 p-6 bg-slate-50 border border-slate-100 hover:border-brand-gold/30 hover:bg-white transition-all duration-500 group">
                    <span className="text-brand-gold font-heading text-xl opacity-30 group-hover:opacity-100">0{idx + 1}</span>
                    <span className="text-brand-navy font-body font-semibold text-sm tracking-tight">{stream}</span>
                  </div>
                ))}
              </div>

              {/* Why This Matters */}
              <div className="p-10 bg-brand-navy text-white relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform duration-700">
                  <ShieldCheck size={120} strokeWidth={0.5} />
                </div>
                <div className="relative z-10 space-y-6">
                  <h4 className="text-brand-gold text-[10px] tracking-[0.4em] uppercase font-bold">Why This Structure Matters</h4>
                  <h3 className="text-2xl md:text-3xl font-heading tracking-tight">Built for Long-term Resilience</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {[
                      "Reduce reliance on a single income source",
                      "Generate early-stage operational cash flow",
                      "Optimise long-term yield potential",
                      "Create resilient asset performance"
                    ].map((text, idx) => (
                      <div key={idx} className="flex items-start space-x-3">
                        <Check size={14} className="text-brand-gold mt-1 shrink-0" />
                        <p className="text-brand-grey text-xs leading-relaxed">{text}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Investment Overview Card (5 cols) */}
            <div className="lg:col-span-5 lg:sticky lg:top-32">
              <div className="bg-slate-50 border border-slate-200 p-8 md:p-12 shadow-2xl space-y-10 relative">
                <div className="absolute -top-px left-0 w-full h-1 bg-brand-gold" />
                <h3 className="text-2xl font-heading tracking-tight text-brand-navy text-center">Investment Overview</h3>
                
                <div className="space-y-6">
                  {[
                    { l: "Location", v: "Prime Sliema location" },
                    { l: "Scale", v: "€3.7M investment platform" },
                    { l: "Horizon", v: "8-year investment horizon" },
                    { l: "Model", v: "Multi-revenue operating model" },
                    { l: "Structure", v: "Flexible exit structures" }
                  ].map((item, idx) => (
                    <div key={idx} className="flex justify-between items-center border-b border-slate-200 pb-4 last:border-0 last:pb-0 group">
                      <span className="text-[10px] tracking-widest uppercase font-bold text-slate-400 group-hover:text-brand-gold transition-colors">{item.l}</span>
                      <span className="text-sm font-body font-semibold text-brand-navy">{item.v}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-4">
                  <button className="w-full bg-brand-navy text-white py-5 text-xs tracking-[0.4em] uppercase font-bold hover:bg-brand-gold hover:text-brand-navy transition-all flex items-center justify-center space-x-3 group">
                    <span>View Opportunities</span>
                    <ArrowRight size={14} className="group-hover:translate-x-2 transition-transform" />
                  </button>
                </div>

                {/* Decorative Seal */}
                <div className="flex justify-center pt-6 opacity-30">
                  <div className="h-20 w-20 border border-brand-gold/30 rounded-full flex items-center justify-center p-2">
                    <div className="h-full w-full border border-brand-gold/30 rounded-full flex items-center justify-center">
                      <span className="text-[8px] tracking-widest uppercase font-bold text-brand-gold">Approved</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Section 5 — Investment Strategy */}
      <section className="py-32 bg-brand-charcoal overflow-hidden relative">
        <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-5" />
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center max-w-4xl mx-auto mb-24 space-y-6">
            <span className="text-brand-gold text-xs tracking-[0.4em] uppercase font-body font-medium">Investment Strategy</span>
            <h2 className="text-4xl md:text-6xl font-heading tracking-tight text-white leading-tight">
              Scalable. Repeatable. <br />
              <span className="text-brand-gold italic">Defensible.</span>
            </h2>
            <div className="pt-6 text-brand-grey font-body leading-relaxed max-w-2xl mx-auto space-y-6 text-sm md:text-base">
              <p>
                Realty Legacy Capital is not structured around isolated projects. We are building a scalable investment platform focused on:
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                {["Strategic Acquisition", "Operational Optimisation", "Multi-Revenue Activation", "Long-Term Asset Growth"].map((item) => (
                  <span key={item} className="px-4 py-2 border border-white/10 bg-white/5 text-white text-[10px] tracking-widest uppercase font-bold">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="max-w-6xl mx-auto">
            <h3 className="text-2xl font-heading text-white tracking-tight border-b border-white/10 pb-6 mb-12 text-center md:text-left">
              Strategy Differentiators
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                {
                  icon: Compass,
                  title: "Market Intelligence & Execution",
                  intro: "Our platform combines:",
                  bullets: ["local Malta expertise", "planning and regulatory insight", "direct operational oversight", "access to opportunities beyond public markets"],
                  outro: null
                },
                {
                  icon: Network,
                  title: "Global Capital Network",
                  intro: "We maintain relationships with:",
                  bullets: ["international investors", "family offices", "strategic operators", "institutional partners"],
                  outro: "This creates efficient capital alignment and long-term scalability."
                },
                {
                  icon: Sparkles,
                  title: "Hospitality-Led Value Creation",
                  intro: "Traditional real estate generates rent. Our investment structures are designed to create:",
                  bullets: ["experience-driven value", "operational income diversification", "brand-enhanced yield performance"],
                  outro: null
                },
                {
                  icon: Leaf,
                  title: "Sustainability as Value Protection",
                  intro: "We integrate:",
                  bullets: ["environmental responsibility", "cultural preservation", "resilient development practices"],
                  outro: "Not as marketing language — but as long-term asset protection."
                }
              ].map((diff, idx) => (
                <div key={idx} className="bg-brand-navy p-10 md:p-12 border border-white/5 hover:border-brand-gold/40 transition-all duration-500 group flex flex-col h-full shadow-2xl relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 group-hover:opacity-20 transition-all duration-700 pointer-events-none">
                    <diff.icon size={120} strokeWidth={0.5} />
                  </div>
                  
                  <div className="relative z-10 flex flex-col h-full">
                    <div className="h-12 w-12 bg-white/5 border border-white/10 rounded-full flex items-center justify-center text-brand-gold mb-8 group-hover:bg-brand-gold group-hover:text-brand-navy transition-colors duration-500">
                      <diff.icon size={20} strokeWidth={1.5} />
                    </div>
                    
                    <h4 className="text-2xl font-heading tracking-tight text-white mb-6">{diff.title}</h4>
                    
                    <p className="text-brand-grey text-xs md:text-sm font-body mb-6 leading-relaxed">
                      {diff.intro}
                    </p>
                    
                    <ul className="space-y-4 mb-6 grow">
                      {diff.bullets.map((bullet, bIdx) => (
                        <li key={bIdx} className="flex items-start space-x-3">
                          <Check size={14} className="text-brand-gold shrink-0 mt-0.5" />
                          <span className="text-white text-[11px] md:text-xs font-medium tracking-wide font-body leading-relaxed">{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    {diff.outro && (
                      <div className="pt-6 border-t border-white/10 mt-auto">
                        <p className="text-brand-sand text-[11px] font-body italic leading-relaxed">
                          {diff.outro}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 6 — Investment Products */}
      <section className="py-32 bg-white overflow-hidden border-t border-slate-100">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-4xl mx-auto mb-20 space-y-6">
            <span className="text-brand-gold text-xs tracking-[0.4em] uppercase font-body font-medium">Investment Products</span>
            <h2 className="text-4xl md:text-5xl font-heading tracking-tight text-brand-navy leading-tight">
              Structured for <br />
              <span className="text-brand-gold italic">Sophisticated Investors</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            
            {/* Equity Participation Card */}
            <div className="bg-slate-50 border border-slate-100 hover:border-brand-gold/30 hover:shadow-2xl transition-all duration-700 flex flex-col group relative overflow-hidden">
              <div className="absolute top-0 right-0 p-12 opacity-[0.03] group-hover:opacity-[0.08] group-hover:scale-125 transition-all duration-700 pointer-events-none">
                <PieChart size={180} />
              </div>
              
              <div className="p-10 md:p-14 flex-grow relative z-10 space-y-8">
                <div className="h-16 w-16 bg-white border border-slate-100 rounded-full flex items-center justify-center text-brand-gold shadow-sm group-hover:bg-brand-navy transition-colors duration-500">
                  <PieChart size={24} strokeWidth={1.5} />
                </div>
                
                <h3 className="text-3xl font-heading tracking-tight text-brand-navy">Equity Participation</h3>
                
                <ul className="space-y-5 pb-8">
                  {[
                    "Direct participation in underlying assets",
                    "Exposure across diversified revenue streams",
                    "Long-term capital appreciation potential",
                    "Flexible exit pathways"
                  ].map((feature, idx) => (
                    <li key={idx} className="flex items-start space-x-4">
                      <Check size={16} className="text-brand-gold shrink-0 mt-0.5" />
                      <span className="text-slate-600 font-body text-[13px] md:text-sm leading-relaxed">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Designed For Box */}
              <div className="bg-brand-navy p-10 md:p-14 relative z-10 mt-auto">
                <p className="text-brand-gold text-[10px] tracking-[0.3em] uppercase font-bold mb-6">Designed for investors seeking:</p>
                <div className="space-y-4">
                  {[
                    "strategic growth",
                    "portfolio diversification",
                    "and long-term value creation."
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-center space-x-3 text-white">
                      <div className="h-1 w-1 bg-brand-gold rounded-full shrink-0" />
                      <span className="font-body text-[13px] tracking-wide font-medium">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Secured Debt Instruments Card */}
            <div className="bg-slate-50 border border-slate-100 hover:border-brand-gold/30 hover:shadow-2xl transition-all duration-700 flex flex-col group relative overflow-hidden">
              <div className="absolute top-0 right-0 p-12 opacity-[0.03] group-hover:opacity-[0.08] group-hover:scale-125 transition-all duration-700 pointer-events-none">
                <Lock size={180} />
              </div>
              
              <div className="p-10 md:p-14 flex-grow relative z-10 space-y-8">
                <div className="h-16 w-16 bg-white border border-slate-100 rounded-full flex items-center justify-center text-brand-gold shadow-sm group-hover:bg-brand-navy transition-colors duration-500">
                  <Lock size={24} strokeWidth={1.5} />
                </div>
                
                <h3 className="text-3xl font-heading tracking-tight text-brand-navy">Secured Debt Instruments</h3>
                
                <ul className="space-y-5 pb-8">
                  {[
                    "Fixed-income investment structures",
                    "Asset-backed security",
                    "Defined maturity horizon",
                    "Predictable yield profile"
                  ].map((feature, idx) => (
                    <li key={idx} className="flex items-start space-x-4">
                      <Check size={16} className="text-brand-gold shrink-0 mt-0.5" />
                      <span className="text-slate-600 font-body text-[13px] md:text-sm leading-relaxed">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Designed For Box */}
              <div className="bg-brand-charcoal p-10 md:p-14 relative z-10 mt-auto border-t border-white/5">
                <p className="text-brand-gold text-[10px] tracking-[0.3em] uppercase font-bold mb-6">Designed for investors prioritising:</p>
                <div className="space-y-4">
                  {[
                    "capital preservation",
                    "downside protection",
                    "and structured income generation."
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-center space-x-3 text-white">
                      <div className="h-1 w-1 bg-brand-gold rounded-full shrink-0" />
                      <span className="font-body text-[13px] tracking-wide font-medium">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Section 7 — About Us */}
      <section className="py-32 bg-slate-50 overflow-hidden border-t border-slate-200">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-center">
            
            {/* Left: Content */}
            <div className="lg:col-span-7 space-y-10">
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <span className="h-px w-12 bg-brand-gold" />
                  <span className="text-brand-gold text-xs tracking-[0.4em] uppercase font-body font-medium">About Us</span>
                </div>
                <h2 className="text-4xl md:text-5xl font-heading tracking-tight text-brand-navy leading-tight">
                  A New Model for <br />
                  <span className="text-brand-gold italic">Mediterranean Investment</span>
                </h2>
                <div className="space-y-6 text-slate-600 font-body text-[15px] leading-relaxed max-w-2xl">
                  <p>
                    Realty Legacy Capital was established to bridge global capital with high-conviction opportunities across Malta and Southern Europe.
                  </p>
                  <p>
                    While our foundation was built through premium real estate and hospitality-led investments, our long-term platform vision extends into sectors shaping the future economy:
                  </p>
                </div>
              </div>

              {/* Sectors Pills */}
              <div className="flex flex-wrap gap-3 pt-2">
                {[
                  "Health",
                  "Technology",
                  "Mobility",
                  "Lifestyle Infrastructure",
                  "Strategic Commercial Assets"
                ].map((sector, idx) => (
                  <span key={idx} className="px-4 py-2 border border-slate-200 bg-white text-brand-navy text-[10px] tracking-widest uppercase font-bold shadow-sm hover:border-brand-gold/50 transition-colors cursor-default">
                    {sector}
                  </span>
                ))}
              </div>
            </div>

            {/* Right: Philosophy Card */}
            <div className="lg:col-span-5 relative">
              <div className="absolute -top-12 -left-12 w-64 h-64 bg-brand-gold/10 rounded-full blur-3xl -z-10" />
              
              <div className="bg-brand-navy p-10 md:p-14 shadow-2xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:scale-110 transition-transform duration-700 pointer-events-none">
                  <Landmark size={200} />
                </div>
                
                <div className="relative z-10 space-y-8">
                  <h3 className="text-2xl font-heading tracking-tight text-white border-b border-white/10 pb-6">
                    Our Philosophy
                  </h3>
                  
                  <div className="space-y-6 text-brand-sand font-heading text-xl italic leading-relaxed">
                    <p>&quot;We believe capital should be protected before it is multiplied.&quot;</p>
                    <p>&quot;We believe enduring assets create enduring value.&quot;</p>
                  </div>

                  <div className="pt-6 space-y-6">
                    <p className="text-brand-gold text-[10px] tracking-[0.3em] uppercase font-bold">We focus on:</p>
                    <ul className="space-y-4">
                      {[
                        "Structure over speculation",
                        "Execution over narrative",
                        "Long-term thinking over short-term cycles"
                      ].map((item, idx) => (
                        <li key={idx} className="flex items-start space-x-4">
                          <Check size={16} className="text-brand-gold shrink-0 mt-0.5" />
                          <span className="text-white font-body text-[13px] tracking-wide font-medium">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Section 9 — Project Locations */}
      <section className="py-32 bg-white overflow-hidden border-t border-slate-100">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            
            {/* Left: The Vision & Expansion */}
            <div className="space-y-12 relative z-10">
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <span className="h-px w-12 bg-brand-gold" />
                  <span className="text-brand-gold text-xs tracking-[0.4em] uppercase font-body font-medium">Project Locations</span>
                </div>
                <h2 className="text-4xl md:text-5xl font-heading tracking-tight text-brand-navy leading-tight">
                  Malta <span className="text-brand-gold mx-2">→</span> Southern Europe <span className="text-brand-gold mx-2">→</span> <span className="text-brand-gold italic">Global</span>
                </h2>
                <p className="text-slate-600 font-body text-lg leading-relaxed max-w-xl">
                  Our current investment focus begins in Malta — one of Europe’s most strategically positioned Mediterranean jurisdictions.
                </p>
              </div>

              <div className="bg-slate-50 border border-slate-100 p-10 relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-6 opacity-[0.03] group-hover:opacity-[0.06] group-hover:scale-110 transition-all duration-700 pointer-events-none">
                  <Globe size={140} />
                </div>
                <h4 className="text-brand-navy font-heading text-xl tracking-tight mb-6">Future Expansion Targets</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8 relative z-10">
                  {["Italy", "Spain", "Portugal", "Additional high-growth Mediterranean regions"].map((region, idx) => (
                    <div key={idx} className="flex items-start space-x-3">
                      <div className="h-1.5 w-1.5 rounded-full bg-brand-gold shrink-0 mt-2" />
                      <span className="text-brand-navy font-body text-sm font-medium leading-relaxed">{region}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Location Selection Criteria */}
            <div className="relative">
              {/* Decorative Map Graphic Behind */}
              <div className="absolute -inset-10 bg-gradient-to-tr from-brand-gold/5 to-transparent opacity-10 blur-[1px] pointer-events-none" />
              
              <div className="bg-brand-navy p-10 md:p-14 shadow-2xl relative z-10 group">
                <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:scale-110 transition-transform duration-700 pointer-events-none">
                  <Map size={160} />
                </div>
                
                <div className="relative z-10 space-y-8">
                  <h3 className="text-2xl md:text-3xl font-heading tracking-tight text-white border-b border-white/10 pb-6">
                    Location Selection Criteria
                  </h3>
                  
                  <p className="text-brand-gold text-[10px] tracking-[0.3em] uppercase font-bold">We prioritise:</p>
                  
                  <ul className="space-y-6">
                    {[
                      { t: "Strong Tourism Fundamentals", d: "High visitor volume and spending." },
                      { t: "Regulatory Stability", d: "Secure, transparent legal frameworks." },
                      { t: "Infrastructure Growth", d: "Government and private expansion initiatives." },
                      { t: "International Demand", d: "Robust expatriate and investor interest." },
                      { t: "Under-optimised Assets", d: "Opportunities for significant value-add." }
                    ].map((criteria, idx) => (
                      <li key={idx} className="flex items-start space-x-4 group/item">
                        <Check size={16} className="text-brand-gold shrink-0 mt-0.5 group-hover/item:scale-125 transition-transform" />
                        <div className="space-y-1">
                          <span className="block text-white font-body text-[13px] tracking-wide font-medium">{criteria.t}</span>
                          <span className="block text-brand-grey text-[11px] leading-relaxed opacity-60">{criteria.d}</span>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Section 8 — Investment Team */}
      <section className="py-32 bg-slate-50 overflow-hidden border-t border-slate-200">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-4xl mx-auto mb-20 space-y-6">
            <span className="text-brand-gold text-xs tracking-[0.4em] uppercase font-body font-medium">Investment Team</span>
            <h2 className="text-4xl md:text-5xl font-heading tracking-tight text-brand-navy leading-tight">
              Execution-Driven. <br />
              <span className="text-brand-gold italic">Internationally Connected.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto mb-16">
            {/* Expertise Card */}
            <div className="bg-brand-navy p-10 md:p-14 shadow-2xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:scale-110 transition-transform duration-700 pointer-events-none">
                <Briefcase size={160} />
              </div>
              <div className="relative z-10 flex flex-col h-full">
                <h3 className="text-2xl font-heading tracking-tight text-white mb-6 border-b border-white/10 pb-6">Platform Expertise</h3>
                <p className="text-brand-grey text-sm font-body mb-8">Our platform combines expertise across:</p>
                <ul className="space-y-6 grow">
                  {[
                    "Real Estate Development", 
                    "Hospitality Operations", 
                    "Investment Structuring", 
                    "Strategic Partnerships", 
                    "International Investor Relations"
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-start space-x-4">
                      <Check size={16} className="text-brand-gold shrink-0 mt-0.5" />
                      <span className="text-white font-body text-[13px] md:text-sm tracking-wide font-medium">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Partners Card */}
            <div className="bg-white border border-slate-200 p-10 md:p-14 shadow-lg hover:shadow-2xl hover:border-brand-gold/30 transition-all duration-500 relative overflow-hidden group">
               <div className="absolute top-0 right-0 p-8 opacity-[0.02] group-hover:opacity-[0.05] group-hover:scale-110 transition-all duration-700 pointer-events-none">
                <Users size={160} />
              </div>
              <div className="relative z-10 flex flex-col h-full">
                <h3 className="text-2xl font-heading tracking-tight text-brand-navy mb-6 border-b border-slate-100 pb-6">Strategic Network</h3>
                <p className="text-slate-500 text-sm font-body mb-8">We work alongside:</p>
                <ul className="space-y-6 grow">
                  {[
                    "Legal and Tax Advisors", 
                    "Hospitality Specialists", 
                    "Planning Consultants", 
                    "Operational Partners"
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-center space-x-4">
                      <div className="h-1.5 w-1.5 rounded-full bg-brand-gold shrink-0" />
                      <span className="text-brand-navy font-body text-[13px] md:text-sm tracking-wide font-medium">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-x-12 gap-y-16 mt-24 max-w-6xl mx-auto">
            {[
              {
                name: "Anthony Theuma",
                role: "CEO, PhD",
                bio: "Business Developer and Project Manager with over 25 years of experience managing multimillion based projects.",
                image: "/anthon.jpeg"
              },
              {
                name: "Nadia Theuma",
                role: "Director, PhD",
                bio: "Director Tourism Portfolio with over 25 years of experience managing sustainable tourism projects.",
                image: "/nadia.jpeg"
              },
              {
                name: "Muhammad Zahid",
                role: "Fund Manager",
                bio: "CIMA, CPA, CFA Investment Foundations with over 15 years of investment experience based in Sliema, Malta.",
                image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=800&auto=format&fit=crop"
              }
            ].map((member, idx) => (
              <div key={idx} className="group">
                <div className="relative aspect-[4/5] mb-8 overflow-hidden bg-white shadow-2xl border-b-4 border-brand-gold">
                  <img 
                    src={member.image} 
                    alt={member.name} 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 scale-100 group-hover:scale-105" 
                  />
                  <div className="absolute inset-0 bg-brand-navy/10 group-hover:bg-transparent transition-colors duration-500" />
                  
                  {/* Decorative Elements */}
                  <div className="absolute top-6 right-6 w-10 h-10 border-t border-r border-white/30 z-10 opacity-0 group-hover:opacity-100 transition-all duration-700" />
                  <div className="absolute bottom-6 left-6 w-10 h-10 border-b border-l border-white/30 z-10 opacity-0 group-hover:opacity-100 transition-all duration-700" />
                </div>
                
                <div className="space-y-4">
                  <div>
                    <h3 className="text-2xl font-heading text-brand-navy tracking-tight">{member.name}</h3>
                    <p className="text-brand-gold text-[10px] tracking-[0.3em] uppercase font-bold mt-1">{member.role}</p>
                  </div>
                  <p className="text-slate-500 text-sm font-body leading-relaxed border-l-2 border-slate-100 pl-4 group-hover:border-brand-gold transition-colors duration-500">
                    {member.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center flex flex-col items-center justify-center space-y-8 mt-24">
             <div className="flex items-center space-x-3 text-slate-400">
               <span className="h-px w-8 bg-slate-200" />
               <p className="font-body text-[11px] tracking-widest uppercase italic">Confidential profiles available upon request</p>
               <span className="h-px w-8 bg-slate-200" />
             </div>
             <Link href="/contact" className="inline-flex items-center space-x-4 bg-brand-gold text-brand-navy px-10 py-5 text-[10px] tracking-widest uppercase font-bold hover:bg-brand-navy hover:text-white transition-all shadow-xl group">
                <span>Request Comprehensive Team Biographies</span>
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
             </Link>
        </div>
        </div>
      </section>

      {/* Section 10 — Upcoming Opportunities */}
      <section className="py-32 bg-brand-charcoal overflow-hidden border-t border-white/5 relative">
        <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-5" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center max-w-4xl mx-auto mb-20 space-y-6">
            <span className="text-brand-gold text-xs tracking-[0.4em] uppercase font-body font-medium">Upcoming Opportunities</span>
            <h2 className="text-4xl md:text-5xl font-heading tracking-tight text-white leading-tight">
              Current & Future <br />
              <span className="text-brand-gold italic">Investment Pipeline</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Current Flagship */}
            <div className="bg-brand-navy p-10 md:p-14 border border-brand-gold/20 shadow-[0_0_30px_rgba(201,161,91,0.05)] hover:shadow-[0_0_40px_rgba(201,161,91,0.15)] transition-all duration-500 flex flex-col justify-center relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:scale-110 transition-transform duration-700 pointer-events-none">
                <Building2 size={160} />
              </div>
              <div className="relative z-10">
                <p className="text-brand-gold text-[10px] tracking-[0.3em] uppercase font-bold mb-6">Current Flagship Platform</p>
                <h3 className="text-3xl font-heading tracking-tight text-white mb-6">Sliema Mixed-Use Hospitality & Lifestyle Asset</h3>
                <p className="text-brand-grey text-sm font-body leading-relaxed mb-10">Our inaugural investment platform strategically positioned within Malta’s most established commercial and lifestyle district.</p>
                <Link href="/portfolio" className="inline-flex items-center space-x-3 text-brand-gold hover:text-white transition-colors">
                  <span className="text-[10px] tracking-widest uppercase font-bold">View Asset Details</span>
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>

            {/* Future Expansion */}
            <div className="bg-brand-navy/50 border border-white/5 p-10 md:p-14 flex flex-col relative overflow-hidden group hover:bg-brand-navy hover:border-white/10 transition-all duration-500">
               <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:scale-110 transition-transform duration-700 pointer-events-none">
                <TrendingUp size={160} />
              </div>
              <div className="relative z-10">
                <p className="text-brand-gold text-[10px] tracking-[0.3em] uppercase font-bold mb-8">Future Expansion Sectors</p>
                <ul className="space-y-6">
                  {[
                    { text: "Health & wellness infrastructure", icon: HeartPulse },
                    { text: "Technology-enabled businesses", icon: Laptop },
                    { text: "Strategic transport ecosystems", icon: TrainFront },
                    { text: "Hospitality-led commercial assets", icon: Building2 },
                    { text: "Premium lifestyle developments", icon: Sparkles }
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-center space-x-4">
                      <div className="h-8 w-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-brand-gold shrink-0">
                        <item.icon size={12} />
                      </div>
                      <span className="text-white font-body text-[13px] md:text-sm tracking-wide font-medium">{item.text}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA SECTION */}
      <section className="py-32 bg-brand-navy relative overflow-hidden text-white border-t border-white/10">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent" />
        </div>
        
        {/* Gold Accent Lines */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24 bg-gradient-to-b from-brand-gold to-transparent" />

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-10">
            <span className="text-brand-gold text-xs tracking-[0.4em] uppercase font-body font-bold block animate-pulse">Limited Participation. Private Access Only.</span>
            
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-heading leading-tight tracking-tight">
              Private Access. <br />
              <span className="text-brand-gold italic">Institutional Vision.</span>
            </h2>
            
            <div className="space-y-6 text-brand-grey font-body md:text-lg leading-relaxed max-w-2xl mx-auto">
              <p>
                Realty Legacy Capital provides select investors access to structured opportunities designed for long-term performance, resilience, and enduring value creation.
              </p>
              <div className="p-6 border border-white/10 bg-white/5 space-y-2 text-sm">
                <p className="text-white font-medium">This is not a traditional property platform.</p>
                <p>It is a disciplined private investment structure built for sophisticated capital.</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row justify-center gap-6 pt-8">
              <Link href="/contact" className="bg-brand-gold text-brand-navy px-10 py-5 text-xs tracking-widest uppercase font-body font-bold hover:bg-white transition-all whitespace-nowrap shadow-[0_0_20px_rgba(201,161,91,0.2)] hover:shadow-[0_0_30px_rgba(255,255,255,0.3)]">
                Request Investor Access
              </Link>
              <Link href="/contact" className="border border-brand-gold text-brand-gold px-10 py-5 text-xs tracking-widest uppercase font-body font-bold hover:bg-brand-gold hover:text-brand-navy transition-all whitespace-nowrap">
                Schedule Private Consultation
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}