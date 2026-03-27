import { useEffect, useState, useRef } from 'react';
import { gsap } from 'gsap';
import { Heart, Activity } from 'lucide-react';

export default function LoadingScreen() {
  const [progress, setProgress] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const heartRef = useRef<HTMLDivElement>(null);
  const ringsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Animate heart
    if (heartRef.current) {
      gsap.to(heartRef.current, {
        scale: 1.1,
        duration: 0.8,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    }

    // Animate rings
    if (ringsRef.current) {
      const rings = ringsRef.current.querySelectorAll('.loading-ring');
      rings.forEach((ring, i) => {
        gsap.to(ring, {
          rotation: i % 2 === 0 ? 360 : -360,
          duration: 3 + i,
          repeat: -1,
          ease: 'none',
        });
      });
    }

    // Progress animation
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        // Non-linear progress for realism
        const increment = prev < 50 ? 2 : prev < 80 ? 1.5 : 0.8;
        return Math.min(prev + increment, 100);
      });
    }, 30);

    return () => clearInterval(interval);
  }, []);

  // Exit animation
  useEffect(() => {
    if (progress >= 100 && containerRef.current) {
      gsap.to(containerRef.current, {
        opacity: 0,
        scale: 1.1,
        filter: 'blur(20px)',
        duration: 0.8,
        ease: 'power2.inOut',
        onComplete: () => {
          if (containerRef.current) {
            containerRef.current.style.display = 'none';
          }
        },
      });
    }
  }, [progress]);

  return (
    <div 
      ref={containerRef}
      className="fixed inset-0 z-[9999] bg-gradient-to-br from-medical-grey to-white flex flex-col items-center justify-center"
    >
      {/* Animated background */}
      <div className="absolute inset-0 medical-grid opacity-50" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-medical-cyan/5 blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-72 h-72 rounded-full bg-medical-teal/5 blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      
      {/* Logo Animation */}
      <div className="relative mb-10">
        <div ref={ringsRef} className="absolute inset-0 flex items-center justify-center">
          <div className="loading-ring absolute w-32 h-32 rounded-full border-2 border-medical-cyan/20" />
          <div className="loading-ring absolute w-40 h-40 rounded-full border border-dashed border-medical-teal/30" />
          <div className="loading-ring absolute w-48 h-48 rounded-full border border-medical-cyan/10" />
        </div>
        
        <div 
          ref={heartRef}
          className="relative w-24 h-24 rounded-full bg-gradient-to-br from-medical-cyan to-medical-teal flex items-center justify-center shadow-medical-lg"
        >
          <Heart className="w-12 h-12 text-white" strokeWidth={2} />
          
          {/* Pulse rings */}
          <div className="absolute inset-0 rounded-full bg-medical-cyan/30 animate-ping" style={{ animationDuration: '2s' }} />
        </div>
        
        {/* Activity indicator */}
        <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 flex items-center gap-1">
          <Activity className="w-4 h-4 text-medical-cyan" />
          <span className="text-xs text-medical-cyan font-medium">Loading</span>
        </div>
      </div>
      
      {/* Text */}
      <h2 className="text-3xl font-bold text-medical-blue mb-2">Medical Excellence</h2>
      <p className="text-text-muted mb-8">Preparing your healthcare experience...</p>
      
      {/* Progress Bar */}
      <div className="w-72 h-2 bg-gray-200 rounded-full overflow-hidden">
        <div 
          className="h-full bg-gradient-to-r from-medical-cyan to-medical-teal transition-all duration-100 ease-out rounded-full"
          style={{ 
            width: `${progress}%`,
            boxShadow: '0 0 10px rgba(11, 140, 179, 0.5)',
          }}
        />
      </div>
      
      {/* Progress Text */}
      <p className="mt-4 text-sm font-medium text-medical-cyan">{Math.round(progress)}%</p>
      
      {/* Loading tips */}
      <div className="mt-8 text-center">
        <p className="text-xs text-text-muted">
          {progress < 30 && 'Initializing medical systems...'}
          {progress >= 30 && progress < 60 && 'Loading specialist profiles...'}
          {progress >= 60 && progress < 90 && 'Preparing booking system...'}
          {progress >= 90 && 'Almost ready...'}
        </p>
      </div>
    </div>
  );
}
