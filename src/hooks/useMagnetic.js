import { useRef, useCallback } from 'react';
import { useMotionValue, useSpring } from 'framer-motion';

/**
 * useMagnetic — Custom hook for magnetic button behavior.
 * 
 * When the user hovers over the element, it applies a subtle 
 * translate pull toward the cursor position using Framer Motion
 * values to avoid conflicts with layoutId animations.
 * 
 * @param {number} strength - Pull strength multiplier (default: 0.3)
 * @returns {{ ref, onMouseMove, onMouseLeave, x, y }}
 */
export function useMagnetic(strength = 0.3) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Apply a spring for a smooth return and smooth pull
  const springX = useSpring(x, { stiffness: 150, damping: 15, mass: 0.1 });
  const springY = useSpring(y, { stiffness: 150, damping: 15, mass: 0.1 });

  const onMouseMove = useCallback((e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const deltaX = (e.clientX - centerX) * strength;
    const deltaY = (e.clientY - centerY) * strength;
    
    x.set(deltaX);
    y.set(deltaY);
  }, [strength, x, y]);

  const onMouseLeave = useCallback(() => {
    x.set(0);
    y.set(0);
  }, [x, y]);

  return { ref, onMouseMove, onMouseLeave, x: springX, y: springY };
}
