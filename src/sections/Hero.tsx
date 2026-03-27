import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Calendar, ChevronRight, Shield, Award, Clock, ArrowDown } from 'lucide-react';
import MagneticButton from '@/components/MagneticButton';
import AnimatedCounter from '@/components/AnimatedCounter';

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const particlesRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const content = contentRef.current;
    const image = imageRef.current;
    const particles = particlesRef.current;
    const stats = statsRef.current;

    if (!section || !content || !image || !particles || !stats) return;

    const ctx = gsap.context(() => {
      // Initial content animation - dramatic entrance
      const tl = gsap.timeline({ delay: 0.3 });
      
      // Badge animation
      tl.fromTo(
        content.querySelectorAll('.trust-badge'),
        { opacity: 0, y: 30, scale: 0.9 },
        { opacity: 1, y: 0, scale: 1, duration: 0.6, stagger: 0.1, ease: 'back.out(1.7)' }
      );

      // Heading animation - split words
      tl.fromTo(
        content.querySelectorAll('.word-reveal'),
        { opacity: 0, y: 80, rotateX: -60 },
        { opacity: 1, y: 0, rotateX: 0, duration: 1, stagger: 0.08, ease: 'power3.out' },
        '-=0.3'
      );

      // Subheading
      tl.fromTo(
        content.querySelector('.subheading'),
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' },
        '-=0.5'
      );

      // CTAs
      tl.fromTo(
        content.querySelectorAll('.cta-button'),
        { opacity: 0, y: 30, scale: 0.9 },
        { opacity: 1, y: 0, scale: 1, duration: 0.6, stagger: 0.1, ease: 'back.out(1.7)' },
        '-=0.4'
      );

      // Stats
      tl.fromTo(
        stats.querySelectorAll('.stat-item'),
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.6, stagger: 0.1, ease: 'power3.out' },
        '-=0.3'
      );

      // Parallax on scroll
      gsap.to(image, {
        yPercent: 20,
        scale: 1.1,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
      });

      // Content fade out on scroll
      gsap.to(content, {
        opacity: 0,
        y: -80,
        filter: 'blur(10px)',
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '60% top',
          scrub: 1,
        },
      });

      // Floating particles animation
      const particleElements = particles.querySelectorAll('.particle');
      particleElements.forEach((particle, i) => {
        gsap.to(particle, {
          y: `random(-80, 80)`,
          x: `random(-40, 40)`,
          duration: `random(4, 8)`,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          delay: i * 0.15,
        });
        
        // Fade in particles
        gsap.fromTo(
          particle,
          { opacity: 0, scale: 0 },
          { opacity: `random(0.3, 0.7)`, scale: 1, duration: 1, delay: 1 + i * 0.1 }
        );
      });

      // Scroll indicator bounce
      gsap.to('.scroll-indicator', {
        y: 10,
        duration: 1,
        repeat: -1,
        yoyo: true,
        ease: 'power1.inOut',
      });
    }, section);

    return () => ctx.revert();
  }, []);

  const scrollToBooking = () => {
    const element = document.querySelector('#booking');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToServices = () => {
    const element = document.querySelector('#services');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div 
      ref={sectionRef}
      className="relative w-full min-h-screen overflow-hidden bg-medical-blue"
    >
      {/* Background Image with Overlay */}
      <div 
        ref={imageRef}
        className="absolute inset-0 w-full h-[120%]"
      >
        <img 
          src="/images/hero-bg.jpg" 
          alt="Futuristic Medical Facility"
          className="w-full h-full object-cover"
        />
        {/* Multi-layer Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-medical-blue/90 via-medical-blue/70 to-medical-blue/90" />
        <div className="absolute inset-0 bg-gradient-to-r from-medical-blue/80 via-transparent to-medical-blue/60" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(0,59,92,0.4)_100%)]" />
      </div>

      {/* Floating Particles */}
      <div ref={particlesRef} className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(25)].map((_, i) => (
          <div
            key={i}
            className="particle absolute rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: `${Math.random() * 6 + 2}px`,
              height: `${Math.random() * 6 + 2}px`,
              background: i % 2 === 0 ? 'rgba(11, 140, 179, 0.4)' : 'rgba(78, 205, 196, 0.4)',
              boxShadow: `0 0 ${Math.random() * 10 + 5}px ${i % 2 === 0 ? 'rgba(11, 140, 179, 0.5)' : 'rgba(78, 205, 196, 0.5)'}`,
            }}
          />
        ))}
      </div>

      {/* Medical Grid Pattern */}
      <div className="absolute inset-0 medical-grid opacity-20" />

      {/* Content */}
      <div 
        ref={contentRef}
        className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 md:px-8 text-center pt-20"
      >
        {/* Trust Badges */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-8">
          <div className="trust-badge glass-dark px-4 py-2 rounded-full flex items-center gap-2 hover:bg-white/20 transition-all duration-300 cursor-pointer group">
            <Shield className="w-4 h-4 text-medical-teal group-hover:scale-110 transition-transform" />
            <span className="text-white/90 text-sm font-medium">JCI Accredited</span>
          </div>
          <div className="trust-badge glass-dark px-4 py-2 rounded-full flex items-center gap-2 hover:bg-white/20 transition-all duration-300 cursor-pointer group">
            <Award className="w-4 h-4 text-medical-teal group-hover:scale-110 transition-transform" />
            <span className="text-white/90 text-sm font-medium">15+ Years Excellence</span>
          </div>
          <div className="trust-badge glass-dark px-4 py-2 rounded-full flex items-center gap-2 hover:bg-white/20 transition-all duration-300 cursor-pointer group">
            <Clock className="w-4 h-4 text-medical-teal group-hover:scale-110 transition-transform" />
            <span className="text-white/90 text-sm font-medium">24/7 Emergency Care</span>
          </div>
        </div>

        {/* Main Heading with Word Reveal */}
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 max-w-5xl leading-tight" style={{ perspective: '1000px' }}>
          <span className="word-reveal inline-block">Medical</span>{' '}
          <span className="word-reveal inline-block">&</span>{' '}
          <span className="word-reveal inline-block">Dental</span>
          <span className="block mt-2">
            <span className="word-reveal inline-block text-transparent bg-clip-text bg-gradient-to-r from-medical-teal via-cyan-300 to-medical-teal">
              Excellence
            </span>{' '}
            <span className="word-reveal inline-block text-transparent bg-clip-text bg-gradient-to-r from-medical-teal via-cyan-300 to-medical-teal">
              Center
            </span>
          </span>
        </h1>

        {/* Subheading */}
        <p className="subheading text-lg md:text-xl text-white/80 max-w-2xl mb-10 leading-relaxed">
          Where Swiss precision meets compassionate care. Experience the future of healthcare with our world-class medical and dental services.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <MagneticButton 
            onClick={scrollToBooking}
            className="cta-button btn-medical text-lg px-8 py-4 flex items-center gap-2"
          >
            <Calendar className="w-5 h-5" />
            Book Appointment
            <ChevronRight className="w-5 h-5" />
          </MagneticButton>
          
          <button 
            onClick={scrollToServices}
            className="cta-button px-8 py-4 rounded-full border-2 border-white/30 text-white font-medium hover:bg-white/10 hover:border-white/50 transition-all duration-300 flex items-center gap-2 group"
          >
            Explore Services
            <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Stats */}
        <div ref={statsRef} className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl">
          {[
            { value: 50000, suffix: '+', label: 'Procedures' },
            { value: 99.9, suffix: '%', label: 'Success Rate', decimals: 1 },
            { value: 0, suffix: '%', label: 'Infection Rate' },
            { value: 4.9, suffix: '', label: 'Patient Rating', decimals: 1 },
          ].map((stat, i) => (
            <div key={i} className="stat-item text-center group cursor-pointer">
              <div className="text-3xl md:text-4xl font-bold text-white mb-1 group-hover:text-medical-teal transition-colors duration-300">
                <AnimatedCounter 
                  end={stat.value} 
                  suffix={stat.suffix}
                  decimals={stat.decimals || 0}
                  duration={2500}
                />
              </div>
              <div className="text-white/60 text-sm group-hover:text-white/80 transition-colors">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Scroll Indicator */}
        <div className="scroll-indicator absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/50 hover:text-white/80 transition-colors cursor-pointer"
          onClick={scrollToServices}
        >
          <span className="text-xs uppercase tracking-wider">Scroll</span>
          <ArrowDown className="w-5 h-5" />
        </div>
      </div>

      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-medical-grey to-transparent" />
    </div>
  );
}
