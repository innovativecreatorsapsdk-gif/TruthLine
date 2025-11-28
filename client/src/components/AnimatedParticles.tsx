import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

interface Particle {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  text: string;
  opacity: number;
}

interface AnimatedParticlesProps {
  isResolving?: boolean;
  verdict?: string;
}

const rumorFragments = [
  'Claim',
  'Unverified',
  'Investigating',
  'Searching',
  'Analyzing',
  'Sources',
  'Evidence',
  'Checking',
  'Truth',
];

export function AnimatedParticles({ isResolving = false, verdict = 'true' }: AnimatedParticlesProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const animationRef = useRef<number | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Initialize particles
    const particles: Particle[] = Array.from({ length: 12 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      vx: (Math.random() - 0.5) * 0.5,
      vy: (Math.random() - 0.5) * 0.5,
      text: rumorFragments[i % rumorFragments.length],
      opacity: Math.random() * 0.3 + 0.1,
    }));

    particlesRef.current = particles;

    const animate = () => {
      particles.forEach((p) => {
        // Update position
        p.x += p.vx;
        p.y += p.vy;

        // Wrap around edges
        if (p.x < -5) p.x = 105;
        if (p.x > 105) p.x = -5;
        if (p.y < -5) p.y = 105;
        if (p.y > 105) p.y = -5;

        // If resolving, drift toward center and increase opacity
        if (isResolving) {
          const centerX = 50;
          const centerY = 50;
          const dx = centerX - p.x;
          const dy = centerY - p.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance > 2) {
            p.vx += (dx / distance) * 0.1;
            p.vy += (dy / distance) * 0.1;
          }

          p.opacity = Math.min(p.opacity + 0.05, 1);
        }

        // Apply damping
        p.vx *= 0.98;
        p.vy *= 0.98;

        // Render particle
        const el = container.querySelector(`[data-particle-id="${p.id}"]`) as HTMLElement;
        if (el) {
          el.style.left = `${p.x}%`;
          el.style.top = `${p.y}%`;
          el.style.opacity = `${p.opacity}`;

          if (isResolving) {
            el.style.filter = `blur(${Math.max(0, 10 - p.opacity * 10)}px)`;
            el.style.fontSize = `${8 + p.opacity * 12}px`;
          }
        }
      });

      animationRef.current = requestAnimationFrame(animate);
    };

    animationRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isResolving]);

  const verdictIcons = {
    true: '✓',
    false: '✗',
    misleading: '⚠',
    unverified: '?',
  };

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 overflow-hidden rounded-lg"
      style={{ perspective: '1000px' }}
    >
      {particlesRef.current.map((p) => (
        <motion.div
          key={p.id}
          data-particle-id={p.id}
          className="absolute text-primary font-bold whitespace-nowrap pointer-events-none"
          initial={{ opacity: 0.1 }}
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            transform: 'translate(-50%, -50%)',
            fontSize: '12px',
          }}
        >
          {isResolving ? verdictIcons[verdict as keyof typeof verdictIcons] || '✓' : p.text}
        </motion.div>
      ))}
    </div>
  );
}
