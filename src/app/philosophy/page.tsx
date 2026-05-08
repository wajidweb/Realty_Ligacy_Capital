import { Shield, Scale, Landmark, Check } from "lucide-react";

export default function PhilosophyPage() {
  return (
    <main className="flex-grow pt-32">
      {/* Page Header */}
      <section className="py-24 bg-brand-navy relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl space-y-8">
            <h1 className="text-xs tracking-[0.5em] uppercase text-brand-gold font-bold">Investment Philosophy</h1>
            <h2 className="text-5xl md:text-8xl font-heading tracking-tight text-white leading-tight">
              Structured Investments. <br />
              Real Assets. <span className="text-brand-gold italic block mt-2">Enduring Legacy.</span>
            </h2>
          </div>
        </div>
      </section>

      {/* Core Philosophy Section */}
      <section className="py-32 bg-white text-brand-navy">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-start">
            
            {/* Left Column: Sophisticated Investors */}
            <div className="space-y-12">
              <h3 className="text-4xl md:text-5xl font-heading tracking-tight leading-tight text-brand-navy">
                We believe sophisticated investors seek more than isolated transactions.
              </h3>
              
              <div className="space-y-8">
                <p className="text-brand-gold text-xs tracking-[0.4em] uppercase font-bold border-b border-slate-100 pb-4">They Seek:</p>
                <div className="grid grid-cols-1 gap-8">
                  {[
                    { title: "Resilient structures", icon: Shield, desc: "Investments built to withstand market volatility and economic shifts." },
                    { title: "Disciplined execution", icon: Scale, desc: "A systematic approach prioritizing structure over speculation." },
                    { title: "Enduring value creation", icon: Landmark, desc: "Long-term thinking focused on structural growth and legacy." }
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-start space-x-6 group">
                      <div className="h-16 w-16 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center group-hover:bg-brand-gold group-hover:text-brand-navy transition-colors duration-500 shrink-0">
                        <item.icon size={24} strokeWidth={1.5} />
                      </div>
                      <div className="space-y-2 pt-2">
                        <h4 className="text-xl font-heading tracking-tight font-bold text-brand-navy capitalize">{item.title}</h4>
                        <p className="text-slate-500 font-body text-sm leading-relaxed">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Multi-Revenue Approach */}
            <div className="relative">
              <div className="absolute -top-10 -right-10 w-64 h-64 bg-brand-gold/10 rounded-full blur-3xl -z-10" />
              <div className="bg-brand-charcoal p-12 md:p-16 shadow-2xl relative text-white overflow-hidden group">
                <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform duration-700 pointer-events-none">
                  <span className="text-8xl font-heading text-brand-gold">RL</span>
                </div>
                
                <div className="space-y-10 relative z-10">
                  <div className="space-y-6">
                    <h3 className="text-3xl font-heading tracking-tight text-white">Multi-Revenue Opportunities</h3>
                    <p className="text-brand-grey font-body text-[15px] leading-relaxed">
                      Realty Legacy Capital develops and structures multi-revenue investment opportunities designed to combine:
                    </p>
                  </div>

                  <ul className="space-y-6">
                    {[
                      "capital preservation",
                      "long-term appreciation",
                      "operational resilience"
                    ].map((point, idx) => (
                      <li key={idx} className="flex items-center space-x-4 border-b border-white/10 pb-5 last:border-0 last:pb-0">
                        <div className="h-10 w-10 rounded-full bg-brand-gold/10 border border-brand-gold/30 flex items-center justify-center shrink-0">
                          <Check size={16} className="text-brand-gold" />
                        </div>
                        <span className="block text-white text-[15px] tracking-wide font-medium capitalize">{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-8 border-t border-brand-gold/20 text-left">
                    <p className="text-brand-sand font-body italic leading-relaxed text-lg">
                      &quot;Our approach integrates institutional discipline with deep regional insight across Malta and Southern Europe.&quot;
                    </p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Archetypes Section - Grey Section */}
      <section className="py-32 bg-slate-50 border-y border-slate-100">
        <div className="container mx-auto px-6 text-center mb-20 space-y-4">
          <span className="text-brand-gold text-xs tracking-[0.4em] uppercase font-bold">Our Foundation</span>
          <h2 className="text-4xl md:text-5xl font-heading tracking-tight text-brand-navy">The Steward & The Architect</h2>
        </div>
        
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Steward */}
            <div className="bg-white p-16 shadow-xl shadow-slate-200/50 border border-slate-100 space-y-8 group hover:-translate-y-2 transition-all duration-500">
              <div className="h-16 w-16 bg-brand-navy/5 flex items-center justify-center rounded-full text-brand-navy">
                <Shield size={24} strokeWidth={1.5} />
              </div>
              <h4 className="text-2xl font-heading tracking-tight text-brand-navy">The Steward</h4>
              <p className="text-slate-500 text-sm font-body leading-relaxed">
                As stewards of capital, we prioritize trust, stability, and the protection of principal. Our focus is on asset-backed security and predictable yield profiles.
              </p>
              <div className="flex flex-wrap gap-4 pt-4">
                {["Trust", "Stability", "Protection"].map((s) => (
                  <span key={s} className="px-4 py-2 bg-brand-navy/5 text-brand-navy text-[10px] tracking-widest uppercase font-medium">{s}</span>
                ))}
              </div>
            </div>
            {/* Architect */}
            <div className="bg-brand-navy p-16 shadow-2xl space-y-8 group hover:-translate-y-2 transition-all duration-500">
              <div className="h-16 w-16 bg-brand-gold/10 flex items-center justify-center rounded-full text-brand-gold">
                <Scale size={24} strokeWidth={1.5} />
              </div>
              <h4 className="text-2xl font-heading tracking-tight text-white">The Architect</h4>
              <p className="text-brand-grey text-sm font-body leading-relaxed">
                As architects of value, we apply vision and intelligent structuring to create long-term wealth. We look beyond public markets for premium assets.
              </p>
              <div className="flex flex-wrap gap-4 pt-4">
                {["Vision", "Structure", "Legacy"].map((s) => (
                  <span key={s} className="px-4 py-2 bg-white/5 text-brand-gold text-[10px] tracking-widest uppercase font-medium">{s}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
