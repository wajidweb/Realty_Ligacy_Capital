export default function PortfolioPage() {
  const assets = [
    { title: "Boutique Hotel", cat: "Hospitality", size: "32 Rooms" },
    { title: "Rooftop Restaurant", cat: "Dining", size: "150 Covers" },
    { title: "Private Members Club", cat: "Lifestyle", size: "500 Members" },
    { title: "Office Suites", cat: "Commercial", size: "1,200 SQM" },
    { title: "Conference Center", cat: "Events", size: "4 Halls" },
    { title: "Language School", cat: "Education", size: "250 Students" }
  ];

  return (
    <main className="flex-grow pt-32">
      {/* Page Header */}
      <section className="py-24 bg-brand-navy border-b border-white/5">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl space-y-6">
            <h1 className="text-xs tracking-[0.5em] uppercase text-brand-gold font-bold">The Portfolio</h1>
            <h2 className="text-5xl md:text-8xl font-heading tracking-tight text-white leading-tight">
              Flagship <br />
              <span className="text-brand-gold italic">Sliema Asset.</span>
            </h2>
            <p className="text-brand-grey text-xl font-body leading-relaxed max-w-2xl">
              An inaugural €3.7M investment platform strategically positioned in Malta’s commercial heart.
            </p>
          </div>
        </div>
      </section>

      {/* Asset Grid Section - White */}
      <section className="py-32 bg-white text-brand-navy">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-20 mb-24">
            <div className="lg:w-1/3 space-y-8">
              <span className="text-brand-gold text-xs tracking-[0.4em] uppercase font-bold">Project Overview</span>
              <h3 className="text-4xl font-heading leading-tight tracking-tight text-brand-navy">Multi-Revenue Institutional Structure</h3>
              <p className="text-slate-500 leading-relaxed font-body">
                The Sliema project integrates six independent revenue streams within a single institutional structure to maximize yield potential and ensure asset resilience across market cycles.
              </p>
              <div className="pt-4 grid grid-cols-2 gap-8 border-t border-slate-100 pt-8">
                <div>
                  <span className="block text-2xl font-heading text-brand-gold">€3.7M</span>
                  <span className="block text-[10px] tracking-widest uppercase font-medium text-slate-400">Total Value</span>
                </div>
                <div>
                  <span className="block text-2xl font-heading text-brand-gold">8 Years</span>
                  <span className="block text-[10px] tracking-widest uppercase font-medium text-slate-400">Horizon</span>
                </div>
              </div>
            </div>
            
            <div className="lg:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-8">
              {assets.map((asset, idx) => (
                <div key={idx} className="group relative overflow-hidden bg-slate-50 p-12 border border-slate-100 hover:bg-brand-navy hover:text-white transition-all duration-500">
                  <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-100 transition-opacity">
                    <span className="text-4xl font-heading text-brand-gold">0{idx + 1}</span>
                  </div>
                  <div className="space-y-4">
                    <span className="text-[10px] tracking-widest uppercase font-medium text-brand-gold">{asset.cat}</span>
                    <h4 className="text-2xl font-heading">{asset.title}</h4>
                    <p className="text-sm font-body opacity-60">Strategic integration of {asset.size.toLowerCase()} within the primary asset structure.</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Pipeline Section - Grey */}
      <section className="py-32 bg-slate-50 border-t border-slate-100">
        <div className="container mx-auto px-6">
          <div className="text-center space-y-4 mb-20">
            <span className="text-brand-gold text-xs tracking-[0.4em] uppercase font-bold">Global Vision</span>
            <h2 className="text-4xl md:text-5xl font-heading tracking-tight text-brand-navy">Future Expansion Targets</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-1">
            {["Italy", "Spain", "Portugal", "Greece"].map((country) => (
              <div key={country} className="bg-white p-16 text-center border border-slate-200 hover:shadow-2xl transition-all duration-500 group">
                <div className="w-12 h-px bg-brand-gold mx-auto mb-8 group-hover:w-24 transition-all duration-500" />
                <h4 className="text-2xl font-heading tracking-tight text-brand-navy tracking-widest uppercase">{country}</h4>
                <p className="text-[10px] tracking-[0.3em] uppercase text-slate-400 mt-4">Coming Soon</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
