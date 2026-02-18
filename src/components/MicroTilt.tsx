import { useRef, useCallback, useState, useEffect } from 'react';
import { cn } from '@/lib/utils';

interface MicroTiltProps {
  children: React.ReactNode;
  className?: string;
  tiltDeg?: number;
  liftPx?: number;
  glowOnHover?: boolean;
  disabled?: boolean;
}

/**
 * Wraps a child element with a subtle cursor-following tilt on hover.
 * Disables itself on mobile/touch and when prefers-reduced-motion is set.
 */
export const MicroTilt = ({
  children,
  className,
  tiltDeg = 3,
  liftPx = 4,
  glowOnHover = true,
  disabled = false,
}: MicroTiltProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const rmq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setIsActive(mq.matches && !rmq.matches);

    const update = () => setIsActive(mq.matches && !rmq.matches);
    mq.addEventListener('change', update);
    rmq.addEventListener('change', update);
    return () => {
      mq.removeEventListener('change', update);
      rmq.removeEventListener('change', update);
    };
  }, []);

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (!isActive || disabled) return;
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2; // -1..1
      const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      el.style.transform = `perspective(600px) rotateY(${x * tiltDeg}deg) rotateX(${-y * tiltDeg}deg) translateY(-${liftPx}px)`;
    },
    [isActive, disabled, tiltDeg, liftPx]
  );

  const handlePointerLeave = useCallback(() => {
    const el = ref.current;
    if (el) el.style.transform = '';
  }, []);

  if (!isActive || disabled) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={cn(
        'transition-[box-shadow] duration-300 will-change-transform',
        glowOnHover && 'hover:shadow-[0_0_24px_-4px_hsl(168_84%_63%_/_0.25)]',
        className
      )}
      style={{ transition: 'transform 0.15s ease-out, box-shadow 0.3s ease-out' }}
    >
      {children}
    </div>
  );
};
