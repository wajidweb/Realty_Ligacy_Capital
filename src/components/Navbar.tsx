"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { Menu, X, MapPin, Mail, Globe, Hash } from "lucide-react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Philosophy", href: "/philosophy" },
    { name: "Sectors", href: "/sectors" },
    { name: "Portfolio", href: "/portfolio" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header className="fixed w-full z-50 transition-all duration-500">
      {/* Top Bar */}
      <div className="hidden lg:block py-3 bg-brand-navy border-b border-white/5 transition-all duration-500">
        <div className="container mx-auto px-6 flex justify-between items-center text-[10px] tracking-[0.2em] uppercase font-body text-brand-grey">
          <div className="flex space-x-8">
            <span className="flex items-center space-x-2">
              <MapPin size={12} className="text-brand-gold" />
              <span>Sliema, Malta</span>
            </span>
            <span className="flex items-center space-x-2">
              <Mail size={12} className="text-brand-gold" />
              <span>info@realtylegacycapital.com</span>
            </span>
          </div>
          <div className="flex space-x-6">
            <Link href="#" className="hover:text-brand-gold transition-colors flex items-center space-x-2">
              <Globe size={12} />
              <span>LinkedIn</span>
            </Link>
            <Link href="#" className="hover:text-brand-gold transition-colors flex items-center space-x-2">
              <Hash size={12} />
              <span>Twitter</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav 
        className={`w-full px-6 transition-all duration-500 relative ${
          isScrolled || pathname !== "/" || isMobileMenuOpen ? "bg-brand-navy/95 backdrop-blur-md border-b border-white/5 py-4" : "bg-transparent py-6 md:py-8"
        }`}
      >
        <div className="container mx-auto px-6 flex justify-between items-center">
          <Link href="/" className="flex items-center group z-50">
            <Image 
              src="/logo.png" 
              alt="Realty Legacy Capital" 
              width={160} 
              height={64} 
              className="w-28 md:w-36 lg:w-40 h-auto object-contain"
              priority 
            />
          </Link>
          
          <div className="hidden lg:flex items-center space-x-10 text-[11px] tracking-[0.25em] uppercase font-body">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                href={link.href} 
                className={`hover:text-brand-gold transition-colors font-medium ${pathname === link.href ? 'text-brand-gold' : 'text-white'}`}
              >
                {link.name}
              </Link>
            ))}
            <Link 
              href="/contact" 
              className="bg-brand-gold text-brand-navy px-8 py-3 hover:bg-brand-sand transition-all duration-300 font-medium tracking-[0.2em] text-[10px]"
            >
              Request Investor Access
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button 
            className="lg:hidden text-brand-gold z-50 p-2 focus:outline-none"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle Menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        <div 
          className={`lg:hidden absolute top-full left-0 w-full bg-brand-navy border-b border-white/5 transition-all duration-300 overflow-hidden ${
            isMobileMenuOpen ? "max-h-[400px] opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="container mx-auto px-6 py-6 flex flex-col space-y-6 text-center">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                href={link.href} 
                onClick={() => setIsMobileMenuOpen(false)}
                className={`text-[11px] tracking-[0.25em] uppercase font-body font-medium ${pathname === link.href ? 'text-brand-gold' : 'text-white hover:text-brand-gold'}`}
              >
                {link.name}
              </Link>
            ))}
            <Link 
              href="/contact" 
              onClick={() => setIsMobileMenuOpen(false)}
              className="bg-brand-gold text-brand-navy px-8 py-4 mx-auto w-full max-w-xs text-[11px] tracking-[0.25em] uppercase font-body font-medium hover:bg-brand-sand transition-all duration-300"
            >
              Request Investor Access
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
}
