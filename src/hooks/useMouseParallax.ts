import { useCallback, type MouseEvent } from 'react';
import { useMotionValue, useSpring, useTransform } from 'framer-motion';

const SPRING_CONFIG = { stiffness: 90, damping: 20, mass: 0.9 };

/**
 * Tracks cursor position within the Hero stage and drives layered 3D parallax:
 * - Foreground (Watch): stronger translation (±16px) & tilt (±4deg)
 * - Midground (Perfume): deeper plane (±9px) & subtle tilt (±2.5deg)
 * - Ambient Rim Light: soft golden glow following the pointer behind products
 */
export function useMouseParallax() {
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const smoothX = useSpring(rawX, SPRING_CONFIG);
  const smoothY = useSpring(rawY, SPRING_CONFIG);

  // Foreground watch layer (±16px, ±4deg)
  const watchX = useTransform(smoothX, [-0.5, 0.5], [-16, 16]);
  const watchY = useTransform(smoothY, [-0.5, 0.5], [-16, 16]);
  const watchRotateY = useTransform(smoothX, [-0.5, 0.5], [-4, 4]);
  const watchRotateX = useTransform(smoothY, [-0.5, 0.5], [4, -4]);

  // Midground perfume layer (±9px, ±2.5deg)
  const perfumeX = useTransform(smoothX, [-0.5, 0.5], [-9, 9]);
  const perfumeY = useTransform(smoothY, [-0.5, 0.5], [-9, 9]);
  const perfumeRotateY = useTransform(smoothX, [-0.5, 0.5], [-2.5, 2.5]);
  const perfumeRotateX = useTransform(smoothY, [-0.5, 0.5], [2.5, -2.5]);

  // Radial gold rim light following pointer softly
  const glowX = useTransform(smoothX, [-0.5, 0.5], [-38, 38]);
  const glowY = useTransform(smoothY, [-0.5, 0.5], [-26, 26]);

  const handleMouseMove = useCallback(
    (e: MouseEvent<HTMLElement>) => {
      const rect = e.currentTarget.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      rawX.set(nx);
      rawY.set(ny);
    },
    [rawX, rawY],
  );

  const handleMouseLeave = useCallback(() => {
    rawX.set(0);
    rawY.set(0);
  }, [rawX, rawY]);

  return {
    watch: { x: watchX, y: watchY, rotateX: watchRotateX, rotateY: watchRotateY },
    perfume: { x: perfumeX, y: perfumeY, rotateX: perfumeRotateX, rotateY: perfumeRotateY },
    glow: { x: glowX, y: glowY },
    handleMouseMove,
    handleMouseLeave,
  };
}
