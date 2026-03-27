import { useScrollProgress } from '@/hooks/useScrollProgress';
import { gsap } from 'gsap';
import { useEffect, useRef } from 'react';

export default function ScrollProgress() {
  const { progress } = useScrollProgress();
  const progressRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (textRef.current) {
      gsap.to(textRef.current, {
        opacity: progress > 5 ? 1 : 0,
        duration: 0.3,
      });
    }
  }, [progress]);

  return (
    <>
      {/* Top progress bar */}
      <div className="fixed top-0 left-0 right-0 h-1 bg-gray-200/50 z-[101]">
        <div
          ref={progressRef}
          className="h-full bg-gradient-to-r from-medical-cyan via-medical-teal to-medical-cyan transition-all duration-100"
          style={{ 
            width: `${progress}%`,
            boxShadow: '0 0 10px rgba(11, 140, 179, 0.5)',
          }}
        />
      </div>
      
      {/* Side progress indicator */}
      <div className="fixed right-4 top-1/2 -translate-y-1/2 z-[100] hidden lg:flex flex-col items-center gap-2">
        <span 
          ref={textRef}
          className="text-xs font-medium text-medical-cyan opacity-0 transition-opacity"
        >
          {Math.round(progress)}%
        </span>
        <div className="w-1 h-24 bg-gray-200/50 rounded-full overflow-hidden">
          <div 
            className="w-full bg-gradient-to-b from-medical-cyan to-medical-teal transition-all duration-100 rounded-full"
            style={{ height: `${progress}%` }}
          />
        </div>
      </div>
    </>
  );
}
