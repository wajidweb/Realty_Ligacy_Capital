import { Building2, HeartPulse, Laptop, TrainFront, Globe, ArrowRight } from "lucide-react";

export default function SectorsPage() {
  const sectors = [
    {
      title: "Premium Real Estate",
      icon: Building2,
      description: "Hospitality-led and mixed-use developments in prime Mediterranean locations designed for multi-layered revenue generation and long-term capital appreciation.",
      points: ["Hospitality-led developments", "Mixed-use locations", "Capital appreciation"]
    },
    {
      title: "Health & Wellness",
      icon: HeartPulse,
      description: "Private healthcare infrastructure, wellness-focused developments, longevity concepts, and medical tourism opportunities aligned with rising global demand.",
      points: ["Private healthcare", "Longevity concepts", "Medical tourism"]
    },
    {
      title: "Technology & Digital Infrastructure",
      icon: Laptop,
      description: "Technology-enabled platforms, AI-aligned businesses, digital infrastructure, and scalable ventures positioned within future-focused economic sectors.",
      points: ["AI-aligned businesses", "Digital infrastructure", "Scalable ventures"]
    },
    {
      title: "Transport & Strategic Mobility",
      icon: TrainFront,
      description: "Investments connected to logistics, regional connectivity, mobility solutions, and infrastructure supporting economic expansion throughout Southern Europe.",
      points: ["Logistics ecosystems", "Mobility solutions", "Regional connectivity"]
    },
    {
      title: "Hospitality & Lifestyle Assets",
      icon: Globe,
      description: "Experience-led investments integrating accommodation, membership ecosystems, premium services, and destination-driven demand.",
      points: ["Experience-led investments", "Membership ecosystems", "Destination-driven demand"]
    }
  ];

  return (
    <main className="flex-grow pt-32">
      {/* Page Header */}
      <section className="py-24 bg-brand-navy border-b border-white/5 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl space-y-6">
            <h1 className="text-xs tracking-[0.5em] uppercase text-brand-gold font-bold">Strategic Investment Sectors</h1>
            <h2 className="text-4xl md:text-6xl font-heading text-white tracking-tight leading-tight">
              A Diversified Investment <br className="hidden md:block" /> Platform Built on <br />
              <span className="text-brand-gold italic">Real Assets</span>
            </h2>
            <p className="text-brand-grey text-lg md:text-xl font-body leading-relaxed max-w-2xl">
              & Long-Term Growth Sectors
            </p>
          </div>
        </div>
      </section>

      {/* Grid Section - White */}
      <section className="py-32 bg-white text-brand-navy">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {sectors.map((sector, idx) => (
              <div key={idx} className="group border border-slate-100 p-12 bg-slate-50/50 hover:bg-brand-navy hover:text-white transition-all duration-700 space-y-8 flex flex-col relative overflow-hidden">

                {/* Watermark Icon */}
                <div className="absolute top-0 right-0 p-8 opacity-[0.03] group-hover:opacity-[0.05] group-hover:scale-125 transition-all duration-700 pointer-events-none text-brand-navy group-hover:text-brand-gold">
                  <sector.icon size={200} strokeWidth={0.5} />
                </div>

                <div className="relative z-10 flex justify-between items-start">
                  <div className="text-brand-navy group-hover:text-brand-gold group-hover:scale-110 transition-all duration-500">
                    <sector.icon size={48} strokeWidth={1} />
                  </div>
                  <span className="text-brand-gold font-heading text-xl opacity-30 group-hover:opacity-100 transition-opacity">0{idx + 1}</span>
                </div>

                <div className="relative z-10 space-y-4 grow">
                  <h3 className="text-3xl font-heading leading-tight tracking-tight">{sector.title}</h3>
                  <p className="font-body text-sm leading-relaxed opacity-70 group-hover:text-brand-grey transition-colors">
                    {sector.description}
                  </p>
                </div>

                <div className="relative z-10 space-y-4 pt-6 border-t border-slate-200 group-hover:border-white/10 transition-colors">
                  {sector.points.map((p) => (
                    <div key={p} className="flex items-center space-x-3 text-[11px] tracking-widest uppercase font-medium">
                      <span className="h-1 w-1 bg-brand-gold rounded-full shrink-0" />
                      <span>{p}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Regional Focus Section - Navy */}
      <section className="py-32 bg-brand-navy relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1523217582562-09d0def993a6?auto=format&fit=crop&q=80')] bg-cover bg-center opacity-10 mix-blend-luminosity" />
        <div className="container mx-auto px-6 relative z-10 text-center">
          <div className="max-w-3xl mx-auto space-y-12">
            <div className="space-y-4">
              <span className="text-brand-gold text-xs tracking-[0.4em] uppercase font-bold">Regional Mandate</span>
              <h2 className="text-4xl md:text-6xl font-heading tracking-tight text-white leading-tight">The Malta & Southern <br />Europe Advantage</h2>
            </div>
            <p className="text-brand-grey text-lg font-body leading-relaxed">
              Leveraging Malta&apos;s status as a prime Mediterranean investment hub and EU member state to provide stability, international connectivity, and high-growth potential.
            </p>
            <div className="pt-8">
              <button className="bg-brand-gold text-brand-navy px-12 py-5 text-xs tracking-widest uppercase font-medium hover:bg-white transition-all">
                Download Region Analysis
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
