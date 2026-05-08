import Link from "next/link";
import Image from "next/image";
import { MapPin, Mail, Phone, Globe, Hash } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-brand-navy pt-24 pb-12 border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-16 mb-20">
          {/* Column 1: About (5 cols) */}
          <div className="lg:col-span-5 space-y-8">
            <Link href="/" className="block">
              <Image 
                src="/logo.png" 
                alt="Realty Legacy Capital" 
                width={240} 
                height={100} 
                className="w-48 lg:w-56 h-auto object-contain" 
              />
            </Link>
            
            <div className="space-y-6">
              <p className="text-brand-grey text-xs md:text-sm font-body leading-loose opacity-80 max-w-md">
                Realty Legacy Capital is a private investment platform focused on premium real estate, health, technology, strategic infrastructure, and hospitality-led opportunities across Malta and Southern Europe.
              </p>
              
              <div className="flex space-x-4">
                {[
                  { icon: Globe, label: 'LN' },
                  { icon: Hash, label: 'TW' }
                ].map((social, idx) => (
                  <Link key={idx} href="#" className="h-10 w-10 border border-white/10 flex items-center justify-center text-brand-gold hover:bg-brand-gold hover:text-brand-navy transition-all uppercase text-[10px] font-bold">
                    <social.icon size={14} strokeWidth={1.5} />
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Column 2: Navigation (2 cols) */}
          <div className="lg:col-span-2 space-y-8">
            <h4 className="text-white font-heading text-lg tracking-tight">Navigation</h4>
            <ul className="space-y-4 text-brand-grey text-[11px] tracking-widest uppercase font-medium font-body">
              <li><Link href="/philosophy" className="hover:text-brand-gold transition-colors">Philosophy</Link></li>
              <li><Link href="/sectors" className="hover:text-brand-gold transition-colors">Sectors</Link></li>
              <li><Link href="/portfolio" className="hover:text-brand-gold transition-colors">Portfolio</Link></li>
              <li><Link href="/contact" className="hover:text-brand-gold transition-colors text-brand-gold">Request Investor Access</Link></li>
            </ul>
          </div>

          {/* Column 3: Contact (5 cols) */}
          <div className="lg:col-span-5 space-y-8">
            <h4 className="text-white font-heading text-lg tracking-tight">Contact Information</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="space-y-6 text-brand-grey text-xs font-body leading-relaxed">
                <div className="flex items-start space-x-4">
                  <MapPin size={16} className="text-brand-gold shrink-0" />
                  <span>The Strand, Sliema,<br />Malta, European Union</span>
                </div>
                <div className="flex items-start space-x-4">
                  <Mail size={16} className="text-brand-gold shrink-0" />
                  <span>info@realtylegacycapital.com</span>
                </div>
              </div>
              <div className="p-6 bg-white/5 border border-white/10 text-center flex flex-col justify-center space-y-2 group hover:border-brand-gold/30 transition-colors">
                <span className="text-brand-gold text-[10px] tracking-widest uppercase font-bold">Direct Line</span>
                <span className="text-white font-heading text-lg">+356 21XX XXXX</span>
              </div>
            </div>
          </div>
        </div>

        {/* Legal Bottom Bar */}
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-brand-grey/40 text-[10px] tracking-widest uppercase font-body">
            © Realty Legacy Capital. All Rights Reserved.
          </p>
          <div className="flex space-x-8 text-[10px] tracking-widest uppercase text-brand-grey/40">
            <Link href="#" className="hover:text-brand-gold transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-brand-gold transition-colors">Terms of Access</Link>
            <Link href="#" className="hover:text-brand-gold transition-colors">Compliance (AML/KYC)</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
