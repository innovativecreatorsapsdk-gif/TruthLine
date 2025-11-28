import { useEffect, useRef, useState } from 'react';

interface TravelingParticle {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  opacity: number;
  startTime: number;
}

export function GlobalAnimatedBackground() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<TravelingParticle[]>([]);
  const animationRef = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    const updateSize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    updateSize();

    // Initialize traveling particles (3D effect)
    let nextId = 0;
    const spawnParticle = () => {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 2 + 0.5;
      return {
        id: nextId++,
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: Math.random() * 3 + 1,
        opacity: Math.random() * 0.4 + 0.1,
        startTime: Date.now(),
      };
    };

    particlesRef.current = Array.from({ length: 25 }, () => spawnParticle());

    let frameCount = 0;
    const animate = () => {
      // Clear with semi-transparent overlay for trail effect
      ctx.fillStyle = 'hsl(240 15% 7% / 0.02)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      frameCount++;

      // Spawn new particles occasionally
      if (frameCount % 30 === 0 && particlesRef.current.length < 35) {
        particlesRef.current.push(spawnParticle());
      }

      particlesRef.current = particlesRef.current.filter((p) => {
        // Update position
        p.x += p.vx;
        p.y += p.vy;

        // Add subtle acceleration (3D depth effect)
        p.vx += (Math.random() - 0.5) * 0.05;
        p.vy += (Math.random() - 0.5) * 0.05;
        p.vx *= 0.99;
        p.vy *= 0.99;

        // Fade out over time
        const age = (Date.now() - p.startTime) / 1000;
        p.opacity = Math.max(0, 0.3 - age * 0.15);

        // Wrap around edges
        if (p.x < -50) p.x = canvas.width + 50;
        if (p.x > canvas.width + 50) p.x = -50;
        if (p.y < -50) p.y = canvas.height + 50;
        if (p.y > canvas.height + 50) p.y = -50;

        if (p.opacity <= 0) return false;

        // Draw particle with glow
        ctx.fillStyle = `hsl(210 90% 55% / ${p.opacity})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();

        // Glow effect
        ctx.fillStyle = `hsl(210 90% 55% / ${p.opacity * 0.3})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 3, 0, Math.PI * 2);
        ctx.fill();

        return true;
      });

      animationRef.current = requestAnimationFrame(animate);
    };

    animationRef.current = requestAnimationFrame(animate);

    const handleResize = () => {
      updateSize();
    };

    window.addEventListener('resize', handleResize);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <>
      <div
        ref={containerRef}
        className="fixed inset-0 pointer-events-none bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950"
        style={{ zIndex: -10 }}
      >
        {/* Animated gradient overlay */}
        <div
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(ellipse 80% 60% at 50% 50%, hsl(220 20% 15% / 0.3) 0%, transparent 100%)',
            animation: 'pulse 8s ease-in-out infinite',
          }}
        />
      </div>
      <canvas
        ref={canvasRef}
        className="fixed inset-0 pointer-events-none"
        style={{ zIndex: -9, top: 0, left: 0 }}
      />
    </>
  );
}
