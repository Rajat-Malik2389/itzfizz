import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

// Register GSAP plugins for useGSAP
gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function HeroSection() {
  const heroRef = useRef(null);
  const headlineRef = useRef(null);
  const statsRef = useRef(null);
  const visualRef = useRef(null);
  const letterRefs = useRef([]);

  // Initial load animations
  useGSAP(() => {
    const ctx = gsap.context(() => {
      // Staggered headline letter reveal
      if (headlineRef.current) {
        const letters = headlineRef.current.querySelectorAll('.letter');
        gsap.from(letters, {
          opacity: 0,
          y: 30,
          duration: 0.6,
          stagger: 0.04,
          ease: 'power3.out',
        });
      }

      // Stats animate in sequentially
      if (statsRef.current) {
        const statItems = statsRef.current.querySelectorAll('.stat-item');
        gsap.from(statItems, {
          opacity: 0,
          y: 20,
          duration: 0.5,
          stagger: 0.15,
          ease: 'power2.out',
          delay: 0.3,
        });
      }

      // Subtle entrance for visual element
      if (visualRef.current) {
        gsap.from(visualRef.current, {
          opacity: 0,
          scale: 0.95,
          duration: 0.8,
          ease: 'power3.out',
          delay: 0.5,
        });
      }
    }, heroRef);

    return () => ctx.revert();
  }, { scope: heroRef });

  // Scroll-driven animation (CORE FEATURE)
  useGSAP(() => {
    if (!visualRef.current || !heroRef.current) return;

    // Smooth scroll-linked movement with easing
    gsap.to(visualRef.current, {
      y: -150,
      rotation: 2,
      scale: 0.98,
      scrollTrigger: {
        trigger: heroRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: 1.2,
        ease: 'power2.inOut',
        markers: import.meta.env.DEV,
      },
    });

    // Parallax effect on stats container
    if (statsRef.current) {
      gsap.to(statsRef.current, {
        y: 50,
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.8,
          ease: 'none',
        },
      });
    }
  }, { scope: heroRef });

  // Cleanup ScrollTrigger on unmount
  useEffect(() => {
    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  const headlineText = 'W E L C O M E   I T Z F I Z Z';

  const stats = [
    { value: '58%', label: 'Increase in pick up point use' },
    { value: '23%', label: 'Decreased in customer phone calls' },
    { value: '27%', label: 'Increase in pick up point use' },
    { value: '40%', label: 'Decreased in customer phone calls' },
  ];

  return (
    <section 
      ref={heroRef} 
      className="relative min-h-screen w-full overflow-hidden bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900"
    >
      {/* Background decorative elements */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-purple-500/20 via-transparent to-transparent" />
      
      {/* Hero Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 pt-20 pb-32">
        
        {/* Animated Headline */}
        <h1 
          ref={headlineRef}
          className="text-4xl md:text-6xl lg:text-7xl font-bold text-white tracking-[0.3em] md:tracking-[0.5em] text-center mb-12"
        >
          {headlineText.split('').map((char, index) => (
            <span 
              key={index}
              ref={(el) => (letterRefs.current[index] = el)}
              className={`letter inline-block ${char === ' ' ? 'mx-2' : ''}`}
            >
              {char}
            </span>
          ))}
        </h1>

        {/* Stats Section */}
        <div ref={statsRef} className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl w-full">
          {stats.map((stat, index) => (
            <div 
              key={index}
              className="stat-item bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:border-purple-400/50 transition-colors duration-300"
            >
              <div className="text-3xl md:text-4xl font-bold text-purple-300 mb-2">
                {stat.value}
              </div>
              <div className="text-white/80 text-sm md:text-base leading-relaxed">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll-Driven Visual Element */}
      <div 
        ref={visualRef}
        className="absolute bottom-20 left-1/2 -translate-x-1/2 w-64 h-64 md:w-96 md:h-96 
                   bg-gradient-to-br from-purple-500 to-pink-500 rounded-full 
                   blur-3xl opacity-60 will-change-transform"
        style={{ transform: 'translate3d(0,0,0)' }}
      >
        {/* Replace with your actual image if needed */}
        {/* <img src="/images/hero-object.png" alt="Hero visual" className="w-full h-full object-contain" /> */}
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/40 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/60 rounded-full mt-2 animate-pulse" />
        </div>
      </div>
    </section>
  );
}