import { useEffect, useState, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './App.css';

// Hooks
import { useLenis } from './hooks/useLenis';

// Components
import Navigation from './components/Navigation';
import EmergencyButton from './components/EmergencyButton';
import LoadingScreen from './components/LoadingScreen';
import CustomCursor from './components/CustomCursor';
import ScrollProgress from './components/ScrollProgress';

// Sections
import Hero from './sections/Hero';
import Scanner from './sections/Scanner';
import Specialties from './sections/Specialties';
import Technology from './sections/Technology';
import Doctors from './sections/Doctors';
import Booking from './sections/Booking';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const mainRef = useRef<HTMLDivElement>(null);
  
  // Initialize smooth scroll
  useLenis();

  useEffect(() => {
    // Simulate loading time for assets
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (isLoading) return;

    // Initialize GSAP animations after loading
    const ctx = gsap.context(() => {
      // Refresh ScrollTrigger after content loads
      ScrollTrigger.refresh();
      
      // Add snap behavior for pinned sections
      const setupSnap = () => {
        const pinned = ScrollTrigger.getAll()
          .filter(st => st.vars.pin)
          .sort((a, b) => a.start - b.start);
        
        const maxScroll = ScrollTrigger.maxScroll(window);
        if (!maxScroll || pinned.length === 0) return;
        
        const pinnedRanges = pinned.map(st => ({
          start: st.start / maxScroll,
          end: (st.end ?? st.start) / maxScroll,
          center: (st.start + ((st.end ?? st.start) - st.start) * 0.5) / maxScroll,
        }));

        ScrollTrigger.create({
          snap: {
            snapTo: (value: number) => {
              const inPinned = pinnedRanges.some(
                range => value >= range.start - 0.02 && value <= range.end + 0.02
              );
              if (!inPinned) return value;
              
              const target = pinnedRanges.reduce(
                (closest, range) =>
                  Math.abs(range.center - value) < Math.abs(closest - value)
                    ? range.center
                    : closest,
                pinnedRanges[0]?.center ?? 0
              );
              return target;
            },
            duration: { min: 0.2, max: 0.5 },
            delay: 0.1,
            ease: 'power2.inOut',
          },
        });
      };

      // Delay snap setup to ensure all ScrollTriggers are created
      setTimeout(setupSnap, 100);
    }, mainRef);

    return () => ctx.revert();
  }, [isLoading]);

  if (isLoading) {
    return <LoadingScreen />;
  }

  return (
    <div ref={mainRef} className="relative bg-medical-grey min-h-screen overflow-x-hidden">
      {/* Custom Cursor */}
      <CustomCursor />
      
      {/* Scroll Progress */}
      <ScrollProgress />
      
      {/* Navigation */}
      <Navigation />
      
      {/* Main Content */}
      <main className="relative">
        {/* Section 1: Hero */}
        <section className="relative z-10">
          <Hero />
        </section>
        
        {/* Section 2: Scanner */}
        <section className="relative z-20">
          <Scanner />
        </section>
        
        {/* Section 3: Specialties */}
        <section className="relative z-30">
          <Specialties />
        </section>
        
        {/* Section 4: Technology */}
        <section className="relative z-40">
          <Technology />
        </section>
        
        {/* Section 5: Doctors */}
        <section className="relative z-50">
          <Doctors />
        </section>
        
        {/* Section 6: Booking */}
        <section className="relative z-60">
          <Booking />
        </section>
      </main>
      
      {/* Emergency Button */}
      <EmergencyButton />
      
      {/* Footer */}
      <footer className="bg-medical-blue text-white py-16 px-4 md:px-8 relative z-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {/* Brand */}
            <div className="lg:col-span-2">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-medical-cyan to-medical-teal flex items-center justify-center">
                  <span className="text-white font-bold text-xl">M</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold">Medical Excellence</h3>
                  <p className="text-white/60 text-sm">Center</p>
                </div>
              </div>
              <p className="text-white/70 mb-6 max-w-md leading-relaxed">
                Where Swiss precision meets compassionate care. Experience the future of healthcare with our world-class medical and dental services.
              </p>
              <div className="flex flex-wrap gap-3">
                <span className="px-4 py-2 bg-white/10 rounded-full text-sm font-medium hover:bg-white/20 transition-colors cursor-pointer">
                  JCI Accredited
                </span>
                <span className="px-4 py-2 bg-white/10 rounded-full text-sm font-medium hover:bg-white/20 transition-colors cursor-pointer">
                  15+ Years
                </span>
                <span className="px-4 py-2 bg-white/10 rounded-full text-sm font-medium hover:bg-white/20 transition-colors cursor-pointer">
                  24/7 Care
                </span>
              </div>
            </div>
            
            {/* Quick Links */}
            <div>
              <h4 className="font-semibold mb-6 text-lg">Quick Links</h4>
              <ul className="space-y-3">
                {[
                  { label: 'Services', href: '#services' },
                  { label: 'Our Doctors', href: '#doctors' },
                  { label: 'Technology', href: '#technology' },
                  { label: 'Book Appointment', href: '#booking' },
                ].map((item) => (
                  <li key={item.label}>
                    <a 
                      href={item.href}
                      className="text-white/70 hover:text-medical-teal transition-colors duration-300 flex items-center gap-2 group"
                    >
                      <span className="w-0 h-px bg-medical-teal group-hover:w-4 transition-all duration-300" />
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            
            {/* Contact */}
            <div>
              <h4 className="font-semibold mb-6 text-lg">Contact Us</h4>
              <ul className="space-y-4">
                <li>
                  <a 
                    href="tel:1-800-MEDICAL"
                    className="flex items-center gap-3 text-white/70 hover:text-medical-teal transition-colors"
                  >
                    <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center">
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-xs text-white/50">24/7 Emergency</p>
                      <p className="font-semibold">1-800-MEDICAL</p>
                    </div>
                  </a>
                </li>
                <li className="flex items-center gap-3 text-white/70">
                  <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs text-white/50">Email</p>
                    <p className="font-semibold">info@medicalexcellence.com</p>
                  </div>
                </li>
                <li className="flex items-center gap-3 text-white/70">
                  <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs text-white/50">Location</p>
                    <p className="font-semibold">123 Healthcare Ave, Medical City</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
          
          {/* Bottom Bar */}
          <div className="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-white/50 text-sm">
              © 2024 Medical & Dental Excellence Center. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <a href="#" className="text-white/50 hover:text-white text-sm transition-colors">Privacy Policy</a>
              <a href="#" className="text-white/50 hover:text-white text-sm transition-colors">Terms of Service</a>
              <a href="#" className="text-white/50 hover:text-white text-sm transition-colors">HIPAA Compliance</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
