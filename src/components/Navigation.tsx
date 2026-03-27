import { useState, useEffect } from 'react';
import { Menu, X, Phone, Calendar, MapPin } from 'lucide-react';
import MagneticButton from './MagneticButton';

const navItems = [
  { label: 'Services', href: '#services' },
  { label: 'Technology', href: '#technology' },
  { label: 'Doctors', href: '#doctors' },
  { label: 'Booking', href: '#booking' },
];

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    // Track active section
    const observerCallback: IntersectionObserverCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, {
      threshold: 0.3,
      rootMargin: '-100px 0px -50% 0px',
    });

    navItems.forEach((item) => {
      const section = document.querySelector(item.href);
      if (section) observer.observe(section);
    });

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, []);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      {/* Main Navigation */}
      <nav 
        className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${
          isScrolled 
            ? 'bg-white/90 backdrop-blur-xl shadow-medical py-3' 
            : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a 
              href="#" 
              className="flex items-center gap-2 group"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              <div className={`w-10 h-10 rounded-full bg-gradient-to-br from-medical-cyan to-medical-teal flex items-center justify-center transition-all duration-300 group-hover:scale-110 ${isScrolled ? 'scale-90' : 'scale-100'}`}>
                <span className="text-white font-bold text-lg">M</span>
              </div>
              <span className={`font-bold text-lg transition-colors duration-300 ${isScrolled ? 'text-medical-blue' : 'text-white'}`}>
                Medical Excellence
              </span>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-1">
              {navItems.map((item) => (
                <button
                  key={item.label}
                  onClick={() => scrollToSection(item.href)}
                  className={`relative px-4 py-2 text-sm font-medium transition-colors duration-300 rounded-full hover:bg-white/10 ${
                    isScrolled ? 'text-text-primary' : 'text-white/90'
                  } ${activeSection === item.href.slice(1) ? 'text-medical-cyan' : ''}`}
                >
                  {item.label}
                  {activeSection === item.href.slice(1) && (
                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-medical-cyan" />
                  )}
                </button>
              ))}
            </div>

            {/* Desktop CTA */}
            <div className="hidden md:flex items-center gap-4">
              <a 
                href="tel:1-800-MEDICAL" 
                className={`flex items-center gap-2 text-sm font-medium transition-colors duration-300 hover:text-medical-cyan ${
                  isScrolled ? 'text-medical-blue' : 'text-white'
                }`}
              >
                <Phone className="w-4 h-4" />
                1-800-MEDICAL
              </a>
              <MagneticButton 
                onClick={() => scrollToSection('#booking')}
                className="btn-medical text-sm py-2.5 px-5 flex items-center gap-2"
                strength={0.3}
              >
                <Calendar className="w-4 h-4" />
                Book Now
              </MagneticButton>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`md:hidden p-2 rounded-lg transition-colors ${
                isScrolled ? 'text-medical-blue' : 'text-white'
              }`}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div 
        className={`fixed inset-0 z-[99] bg-white transition-transform duration-500 md:hidden ${
          isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="pt-24 px-6">
          <div className="flex flex-col gap-2">
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={() => scrollToSection(item.href)}
                className={`text-left py-4 px-4 rounded-xl text-lg font-semibold transition-all duration-300 ${
                  activeSection === item.href.slice(1)
                    ? 'bg-medical-cyan/10 text-medical-cyan'
                    : 'text-medical-blue hover:bg-gray-50'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
          
          <div className="mt-8 space-y-4">
            <a 
              href="tel:1-800-MEDICAL" 
              className="flex items-center gap-3 text-medical-blue p-4 rounded-xl bg-gray-50 hover:bg-medical-cyan/10 transition-colors"
            >
              <div className="w-12 h-12 rounded-full bg-medical-cyan/10 flex items-center justify-center">
                <Phone className="w-5 h-5 text-medical-cyan" />
              </div>
              <div>
                <p className="text-sm text-text-muted">24/7 Emergency</p>
                <p className="font-semibold">1-800-MEDICAL</p>
              </div>
            </a>
            
            <button 
              onClick={() => scrollToSection('#booking')}
              className="w-full btn-medical flex items-center justify-center gap-2 py-4"
            >
              <Calendar className="w-5 h-5" />
              Book Appointment
            </button>
            
            <button 
              onClick={() => scrollToSection('#booking')}
              className="w-full flex items-center justify-center gap-2 py-4 border-2 border-medical-blue text-medical-blue rounded-full font-medium hover:bg-medical-blue hover:text-white transition-all duration-300"
            >
              <MapPin className="w-5 h-5" />
              Get Directions
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Mobile Navigation */}
      <div className="fixed bottom-0 left-0 right-0 z-[100] bg-white border-t border-gray-100 md:hidden safe-area-pb">
        <div className="flex items-center justify-around py-2">
          <button 
            onClick={() => scrollToSection('#services')}
            className={`flex flex-col items-center gap-1 text-xs p-2 rounded-lg transition-colors ${
              activeSection === 'services' ? 'text-medical-cyan bg-medical-cyan/10' : 'text-text-muted'
            }`}
          >
            <Menu className="w-5 h-5" />
            Services
          </button>
          
          <a 
            href="tel:1-800-MEDICAL"
            className="flex flex-col items-center gap-1 text-xs text-medical-red p-2"
          >
            <div className="w-12 h-12 rounded-full bg-medical-red flex items-center justify-center animate-emergency-pulse shadow-emergency">
              <Phone className="w-5 h-5 text-white" />
            </div>
            Emergency
          </a>
          
          <button 
            onClick={() => scrollToSection('#booking')}
            className={`flex flex-col items-center gap-1 text-xs p-2 rounded-lg transition-colors ${
              activeSection === 'booking' ? 'text-medical-cyan bg-medical-cyan/10' : 'text-text-muted'
            }`}
          >
            <Calendar className="w-5 h-5" />
            Book
          </button>
        </div>
      </div>
    </>
  );
}
