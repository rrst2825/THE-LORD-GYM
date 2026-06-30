import React, { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Import our modular luxurious elements
import Header from './components/Header';
import Hero from './components/Hero';
import Stats from './components/Stats';
import WhyChooseUs from './components/WhyChooseUs';
import Services from './components/Services';
import Process from './components/Process';
import Portfolio from './components/Portfolio';
import Testimonials from './components/Testimonials';
import Faq from './components/Faq';
import InquiryForm from './components/InquiryForm';
import Footer from './components/Footer';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function App() {
  const containerRef = useRef<HTMLDivElement>(null);
  const cinematicRef = useRef<HTMLDivElement>(null);
  const cinematicZoomImgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    // 1. Lenis Smooth Scroll
    let lenis: any;
    // @ts-ignore
    import('@studio-freight/lenis').then((LenisModule) => {
      lenis = new LenisModule.default({
        duration: 1.2,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      } as any);

      function raf(time: number) {
        if (lenis) {
          lenis.raf(time);
          requestAnimationFrame(raf);
        }
      }
      requestAnimationFrame(raf);
    });

    // 2. GSAP: Elegant Typography Reveal
    gsap.fromTo(
      '.reveal-sachin-text',
      { y: '100%', opacity: 0, clipPath: 'polygon(0 0, 100% 0, 100% 0, 0 0)' },
      {
        y: '0%',
        opacity: 1,
        clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)',
        duration: 1.2,
        stagger: 0.15,
        ease: 'power4.out',
      }
    );

    // 3. GSAP: Parallax Cinematic Image Scale down on scroll
    if (cinematicZoomImgRef.current && cinematicRef.current) {
      gsap.fromTo(
        cinematicZoomImgRef.current,
        { scale: 1.3, filter: 'brightness(0.2) contrast(115%)' },
        {
          scale: 1,
          filter: 'brightness(0.35) contrast(100%)',
          ease: 'none',
          scrollTrigger: {
            trigger: cinematicRef.current,
            start: 'top bottom',
            end: 'top top',
            scrub: true,
          },
        }
      );
    }

    return () => {
      if (lenis) {
        lenis.destroy();
      }
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <div ref={containerRef} className="bg-[#070707] text-[#f3f3f3] font-sans antialiased selection:bg-[#dfb15b] selection:text-black overflow-hidden min-h-screen flex flex-col">
      
      {/* Premium Navbar */}
      <Header />

      {/* Hero Section */}
      <Hero />

      {/* Stats/Achievements Section */}
      <Stats />

      {/* Why Choose Us */}
      <WhyChooseUs />

      {/* Services Overview */}
      <Services />

      {/* Cinematic Full Width Parallax Gap Section */}
      <section ref={cinematicRef} className="relative h-[80vh] flex items-center justify-center overflow-hidden border-y border-white/[0.05]">
        <div className="w-full h-full relative">
          <img 
            ref={cinematicZoomImgRef}
            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=2000&q=80" 
            alt="Elite Heavy Strength Equipment" 
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#070707] via-transparent to-[#070707] z-10" />
          
          <div className="absolute inset-0 flex flex-col justify-center items-center text-center px-6 max-w-4xl mx-auto z-20">
            <span className="text-[#dfb15b] text-[10px] tracking-[0.4em] uppercase mb-4 block font-semibold">THE SOVEREIGN ORE</span>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-light tracking-tight mb-6 text-white uppercase leading-tight">
              A WIDE VARIETY OF <br />
              <span className="font-serif italic capitalize tracking-normal text-[#dfb15b]">NECESSARY GEAR.</span>
            </h2>
            <p className="text-neutral-400 max-w-lg text-xs md:text-sm font-light leading-relaxed tracking-wide">
              No filler space. Every platform, pin, collar, and rack serves a calculated objective: maximum biomechanical trajectory for premium hypertrophy performance.
            </p>
          </div>
        </div>
      </section>

      {/* Our Process Journey */}
      <Process />

      {/* Before & After Cases */}
      <Portfolio />

      {/* Testimonials */}
      <Testimonials />

      {/* FAQ Accordeons */}
      <Faq />

      {/* Inquiry Form */}
      <InquiryForm />

      {/* Premium Footer */}
      <Footer />

    </div>
  );
}
