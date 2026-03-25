import { useEffect, useState, useCallback } from 'react';
import { motion } from 'framer-motion';

export const CustomCursor = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isMobile, setIsMobile] = useState(true);
  const [magnetTarget, setMagnetTarget] = useState<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    setIsMobile(!mediaQuery.matches);

    const handleChange = (e: MediaQueryListEvent) => {
      setIsMobile(!e.matches);
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    setPosition({ x: e.clientX, y: e.clientY });
    setIsVisible(true);
  }, []);

  useEffect(() => {
    if (isMobile) return;

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [isMobile, handleMouseMove]);

  // Magnetic hover effect
  useEffect(() => {
    if (isMobile) return;

    const handleElementHover = (e: MouseEvent) => {
      const target = e.currentTarget as HTMLElement;
      const rect = target.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      setMagnetTarget({ x: centerX, y: centerY });
      setIsHovering(true);
    };

    const handleElementLeave = () => {
      setMagnetTarget(null);
      setIsHovering(false);
    };

    // Use event delegation instead of attaching to every element
    const handleOver = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest(
        'a, button, [role="button"], input, textarea, select, [data-cursor-hover]'
      );
      if (target) {
        const rect = target.getBoundingClientRect();
        setMagnetTarget({ x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 });
        setIsHovering(true);
      }
    };

    const handleOut = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest(
        'a, button, [role="button"], input, textarea, select, [data-cursor-hover]'
      );
      if (target) {
        setMagnetTarget(null);
        setIsHovering(false);
      }
    };

    document.addEventListener('mouseover', handleOver, { passive: true });
    document.addEventListener('mouseout', handleOut, { passive: true });

    return () => {
      document.removeEventListener('mouseover', handleOver);
      document.removeEventListener('mouseout', handleOut);
    };
  }, [isMobile]);

  if (isMobile) return null;

  const cursorX = magnetTarget ? magnetTarget.x - 4 : position.x - 4;
  const cursorY = magnetTarget ? magnetTarget.y - 4 : position.y - 4;
  const ringX = magnetTarget ? magnetTarget.x : position.x;
  const ringY = magnetTarget ? magnetTarget.y : position.y;

  return (
    <>
      {/* Inner dot */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999]"
        animate={{
          x: cursorX,
          y: cursorY,
          scale: isHovering ? 0.5 : 1,
          opacity: isVisible ? 1 : 0,
        }}
        transition={{
          type: 'spring',
          stiffness: 500,
          damping: 28,
          mass: 0.5,
        }}
      >
        <div 
          className="w-2 h-2 rounded-full"
          style={{ background: 'hsl(168 84% 63%)' }}
        />
      </motion.div>

      {/* Outer ring */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9998]"
        animate={{
          x: ringX - (isHovering ? 24 : 16),
          y: ringY - (isHovering ? 24 : 16),
          scale: isHovering ? 1.5 : 1,
          opacity: isVisible ? 0.5 : 0,
        }}
        transition={{
          type: 'spring',
          stiffness: 200,
          damping: 20,
          mass: 0.8,
        }}
      >
        <div 
          className="rounded-full"
          style={{ 
            width: isHovering ? 48 : 32, 
            height: isHovering ? 48 : 32,
            border: '1px solid hsl(168 84% 63% / 0.5)',
            transition: 'width 0.2s, height 0.2s',
          }} 
        />
      </motion.div>
    </>
  );
};
