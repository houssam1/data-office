// src/hooks/useKPIAnimation.js
// Hook pour animer les compteurs KPI avec IntersectionObserver

import { useState, useEffect, useRef } from 'react';

export function useKPIAnimation(targetValue, duration = 2000) {
  const [currentValue, setCurrentValue] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          const startTime = performance.now();
          const isDecimal = targetValue % 1 !== 0;
          
          const animate = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            // Easing function (ease-out cubic)
            const eased = 1 - Math.pow(1 - progress, 3);
            const value = eased * targetValue;
            
            setCurrentValue(isDecimal ? parseFloat(value.toFixed(1)) : Math.floor(value));
            
            if (progress < 1) {
              requestAnimationFrame(animate);
            }
          };
          
          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [targetValue, duration, hasAnimated]);

  return { currentValue, ref };
}
