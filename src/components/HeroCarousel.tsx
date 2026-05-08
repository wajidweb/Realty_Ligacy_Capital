"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

const slides = [
  {
    image: "https://images.unsplash.com/photo-1582407947304-fd86f028f716?q=80&w=2496&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D?auto=format&fit=crop&q=80",
    subtitle: "By Invitation Only",
    title: (
      <>
        Access Institutional Grade <br />
        <span className="text-brand-gold italic text-4xl sm:text-5xl md:text-6xl lg:text-7xl block mt-2">Investment Opportunities</span>
      </>
    ),
    text: "Across Real Estate, Health, Technology and Strategic Infrastructure. Realty Legacy Capital is a private investment platform connecting global capital with high conviction opportunities.",
  },
  {
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80",
    subtitle: "Southern Europe Focus",
    title: (
      <>
        Connecting Global Capital <br />
        <span className="text-brand-gold italic text-4xl sm:text-5xl md:text-6xl lg:text-7xl block mt-2">Across Malta</span>
      </>
    ),
    text: "Our foundation begins with premium real estate and hospitality led investments. We provide exclusive access to enduring assets tailored for sophisticated investors.",
  },
  {
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80",
    subtitle: "Enduring Legacy",
    title: (
      <>
        Driven By Long Term <br />
        <span className="text-brand-gold italic text-4xl sm:text-5xl md:text-6xl lg:text-7xl block mt-2">Structural Growth</span>
      </>
    ),
    text: "Expanding into sectors that shape the future economy. We protect and multiply wealth through rigorous execution and deep market insight.",
  },
];

export default function HeroCarousel() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative h-screen w-full overflow-hidden bg-brand-navy">
      {/* Background Slides */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out z-0 ${
            index === current ? "opacity-100" : "opacity-0"
          }`}
        >
          <div className="absolute inset-0 bg-brand-navy/60 z-10" />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-navy via-brand-navy/80 to-transparent z-10" />
          <div
            className={`absolute inset-0 bg-cover bg-center transform transition-transform duration-[10000ms] ease-out ${
              index === current ? "scale-105" : "scale-100"
            }`}
            style={{ backgroundImage: `url('${slide.image}')` }}
          />
        </div>
      ))}

      {/* Content */}
      <div className="container mx-auto px-6 relative z-20 h-full flex items-center pt-24 md:pt-20">
        <div className="max-w-4xl space-y-6 md:space-y-8">
          {/* Animated Subtitle with Line */}
          <div className="flex items-center space-x-3 md:space-x-4 overflow-hidden">
            <span className="h-px w-8 md:w-12 bg-brand-gold block" />
            <span
              key={`sub-${current}`}
              className="text-brand-gold text-[10px] md:text-xs tracking-[0.3em] md:tracking-[0.4em] uppercase font-body font-medium animate-fade-in-up"
              style={{ animationFillMode: "forwards" }}
            >
              {slides[current].subtitle}
            </span>
          </div>

          {/* Animated Title */}
          <h1
            key={`title-${current}`}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-heading leading-[1.05] tracking-tight text-white animate-fade-in-up delay-100"
            style={{ animationFillMode: "forwards", opacity: 0 }}
          >
            {slides[current].title}
          </h1>

          {/* Animated Text */}
          <div
            key={`text-${current}`}
            className="text-brand-grey text-base md:text-lg lg:text-xl font-body max-w-2xl leading-relaxed animate-fade-in-up delay-200"
            style={{ animationFillMode: "forwards", opacity: 0 }}
          >
            {slides[current].text}
          </div>

          {/* Animated Buttons */}
          <div
            key={`btns-${current}`}
            className="flex flex-col sm:flex-row gap-4 sm:gap-5 pt-4 animate-fade-in-up delay-300"
            style={{ animationFillMode: "forwards", opacity: 0 }}
          >
            <Link
              href="/contact"
              className="bg-brand-gold text-brand-navy px-8 py-4 md:px-10 md:py-5 text-[10px] md:text-xs tracking-widest uppercase font-body font-medium hover:bg-white transition-all text-center"
            >
              Request Investor Access
            </Link>
            <Link
              href="/contact"
              className="border border-white/30 text-white px-8 py-4 md:px-10 md:py-5 text-[10px] md:text-xs tracking-widest uppercase font-body font-medium hover:bg-white hover:text-brand-navy transition-all text-center"
            >
              Download Investor Memorandum
            </Link>
          </div>
        </div>
      </div>

      {/* Carousel Controls */}
      <div className="absolute bottom-6 right-6 md:bottom-10 md:right-10 z-30 flex space-x-3 md:space-x-4">
        <button
          onClick={() => setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1))}
          className="h-10 w-10 md:h-12 md:w-12 border border-white/20 flex items-center justify-center text-white hover:bg-brand-gold hover:text-brand-navy hover:border-brand-gold transition-all"
          aria-label="Previous Slide"
        >
          <ArrowLeft size={20} />
        </button>
        <button
          onClick={() => setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1))}
          className="h-10 w-10 md:h-12 md:w-12 border border-white/20 flex items-center justify-center text-white hover:bg-brand-gold hover:text-brand-navy hover:border-brand-gold transition-all"
          aria-label="Next Slide"
        >
          <ArrowRight size={20} />
        </button>
      </div>
      
      {/* Scroll Down Indicator */}
      <div className="absolute bottom-0 left-10 z-30 hidden md:flex flex-col items-center">
        <span className="text-[10px] tracking-[0.3em] uppercase text-white/50 -rotate-90 mb-12 origin-left">Scroll Down</span>
        <div className="w-px h-16 bg-white/20" />
      </div>
    </section>
  );
}
