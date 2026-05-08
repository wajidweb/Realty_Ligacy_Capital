export default function ContactPage() {
  return (
    <main className="flex-grow pt-32">
      {/* Page Header */}
      <section className="py-24 bg-brand-navy border-b border-white/5 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10" />
        <div className="container mx-auto px-6 relative z-10 text-center">
          <div className="max-w-4xl mx-auto space-y-6">
            <h1 className="text-xs tracking-[0.5em] uppercase text-brand-gold font-bold">Contact Us</h1>
            <h2 className="text-5xl md:text-8xl font-heading tracking-tight text-white leading-tight">
              Request <br />
              <span className="text-brand-gold italic">Private Access.</span>
            </h2>
          </div>
        </div>
      </section>

      {/* Contact Form Section - White */}
      <section className="py-32 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-20">
            {/* Contact Info Sidebar */}
            <div className="lg:col-span-1 space-y-12">
              <div className="space-y-6">
                <span className="text-brand-gold text-xs tracking-[0.4em] uppercase font-bold">The Gatekeeper</span>
                <h3 className="text-3xl font-heading tracking-tight text-brand-navy leading-tight">We are here to guide your legacy.</h3>
                <p className="text-slate-500 font-body leading-relaxed">
                  Entry to the Realty Legacy Capital platform is reserved for sophisticated investors and institutional partners.
                </p>
              </div>

              <div className="space-y-8">
                <div className="flex items-start space-x-6">
                  <div className="h-12 w-12 bg-slate-50 border border-slate-100 flex items-center justify-center text-xl">📍</div>
                  <div className="space-y-1">
                    <h4 className="text-brand-navy font-heading font-bold uppercase text-xs tracking-widest">Headquarters</h4>
                    <p className="text-slate-400 text-sm font-body">The Strand, Sliema, Malta, EU</p>
                  </div>
                </div>
                <div className="flex items-start space-x-6">
                  <div className="h-12 w-12 bg-slate-50 border border-slate-100 flex items-center justify-center text-xl">✉️</div>
                  <div className="space-y-1">
                    <h4 className="text-brand-navy font-heading font-bold uppercase text-xs tracking-widest">Inquiries</h4>
                    <p className="text-slate-400 text-sm font-body">info@realtylegacycapital.com</p>
                  </div>
                </div>
                <div className="flex items-start space-x-6">
                  <div className="h-12 w-12 bg-slate-50 border border-slate-100 flex items-center justify-center text-xl">📞</div>
                  <div className="space-y-1">
                    <h4 className="text-brand-navy font-heading font-bold uppercase text-xs tracking-widest">Direct Line</h4>
                    <p className="text-slate-400 text-sm font-body">+356 21XX XXXX</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-2">
              <div className="bg-slate-50 p-12 md:p-20 border border-slate-100 shadow-2xl shadow-slate-200/50">
                <form className="space-y-10">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    <div className="space-y-3">
                      <label className="text-[10px] tracking-widest uppercase text-slate-400 font-medium">Full Name</label>
                      <input type="text" className="w-full bg-white border border-slate-200 px-6 py-4 text-brand-navy focus:border-brand-gold outline-none transition-colors shadow-sm" placeholder="e.g. Alexander Sterling" />
                    </div>
                    <div className="space-y-3">
                      <label className="text-[10px] tracking-widest uppercase text-slate-400 font-medium">Institutional Email</label>
                      <input type="email" className="w-full bg-white border border-slate-200 px-6 py-4 text-brand-navy focus:border-brand-gold outline-none transition-colors shadow-sm" placeholder="e.g. sterling@familyoffice.com" />
                    </div>
                  </div>
                  <div className="space-y-3">
                    <label className="text-[10px] tracking-widest uppercase text-slate-400 font-medium">Investor Classification</label>
                    <select className="w-full bg-white border border-slate-200 px-6 py-4 text-brand-navy focus:border-brand-gold outline-none transition-colors shadow-sm appearance-none">
                      <option>Institutional Fund</option>
                      <option>Family Office</option>
                      <option>High Net Worth Individual</option>
                      <option>Strategic Partner</option>
                    </select>
                  </div>
                  <div className="space-y-3">
                    <label className="text-[10px] tracking-widest uppercase text-slate-400 font-medium">Message</label>
                    <textarea className="w-full bg-white border border-slate-200 px-6 py-4 text-brand-navy focus:border-brand-gold outline-none transition-colors shadow-sm min-h-[150px]" placeholder="Briefly describe your investment focus"></textarea>
                  </div>
                  
                  <button className="w-full bg-brand-navy text-white py-6 text-xs tracking-[0.4em] uppercase font-bold hover:bg-brand-gold hover:text-brand-navy transition-all shadow-xl">
                    Submit Access Request
                  </button>
                  <p className="text-[10px] text-slate-400 text-center font-body italic leading-relaxed">
                    &quot;Privacy and confidentiality are institutional pillars of our platform.&quot;
                  </p>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
