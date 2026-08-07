import React, { useEffect, useRef, useState } from 'react';

export default function VerticalBarCurtain({ variant = 'hero', barCount = 24 }) {
  const containerRef = useRef(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    let animationFrameId;

    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      
      // Calculate scroll ratio (0 = coming into bottom, 1 = scrolled past top)
      const totalDistance = windowHeight + rect.height;
      const currentPos = windowHeight - rect.top;
      const rawProgress = Math.max(0, Math.min(1, currentPos / totalDistance));
      
      setScrollProgress(rawProgress);
    };

    const onScroll = () => {
      animationFrameId = requestAnimationFrame(handleScroll);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', onScroll);
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, []);

  const bars = Array.from({ length: barCount }, (_, i) => {
    const centerIndex = (barCount - 1) / 2;
    const normDist = Math.abs(i - centerIndex) / centerIndex;
    
    // Parabolic arch delay curve (center bars trigger first, outer bars cascade)
    const archDelay = Math.pow(normDist, 1.8) * 0.35;
    
    // Individual bar animation progress mapped against scroll position
    const startThresh = 0.1 + archDelay;
    const endThresh = 0.75 + archDelay * 0.2;
    
    let barProgress = (scrollProgress - startThresh) / (endThresh - startThresh);
    barProgress = Math.max(0, Math.min(1, barProgress));
    
    // Height factor: center bars taller forming inverted V / pyramid arch
    const heightFactor = 100 - normDist * 35; // 100% down to 65% at edges

    return {
      id: i,
      barProgress,
      heightFactor,
      normDist,
    };
  });

  return (
    <div 
      ref={containerRef} 
      className={`vertical-bar-curtain-container variant-${variant}`}
    >
      <div className="curtain-bars-row">
        {bars.map((bar) => {
          // Slide translateY: 0% (fully extended) down to -100% or +100% (retracted)
          const translateY = (1 - bar.barProgress) * -100;
          const scaleY = 0.2 + bar.barProgress * 0.8;
          
          return (
            <div
              key={bar.id}
              className="curtain-single-bar"
              style={{
                height: `${bar.heightFactor}%`,
                transform: `translateY(${translateY}%) scaleY(${scaleY})`,
                opacity: 0.15 + bar.barProgress * 0.85,
              }}
            >
              <div className="bar-gradient-glow" />
            </div>
          );
        })}
      </div>
    </div>
  );
}
