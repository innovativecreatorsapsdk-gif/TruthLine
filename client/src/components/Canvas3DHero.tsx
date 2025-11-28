import { useRef, useEffect } from 'react';
import gsap from 'gsap';

export function Canvas3DHero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const contextRef = useRef<CanvasRenderingContext2D | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    contextRef.current = ctx;

    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Particle system for 3D effect
    const particles: Particle[] = [];
    const particleCount = 150;

    class Particle {
      x: number;
      y: number;
      z: number;
      vx: number;
      vy: number;
      vz: number;
      size: number;
      color: string;

      constructor() {
        this.x = (Math.random() - 0.5) * 2000;
        this.y = (Math.random() - 0.5) * 2000;
        this.z = Math.random() * 2000;
        this.vx = (Math.random() - 0.5) * 3;
        this.vy = (Math.random() - 0.5) * 3;
        this.vz = (Math.random() - 0.5) * 3;
        this.size = Math.random() * 2 + 1;
        const colors = ['#06b6d4', '#3b82f6', '#8b5cf6', '#a855f7'];
        this.color = colors[Math.floor(Math.random() * colors.length)];
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;
        this.z += this.vz;

        // Wrap around
        if (Math.abs(this.x) > 1500) this.vx *= -1;
        if (Math.abs(this.y) > 1500) this.vy *= -1;
        if (this.z < 0 || this.z > 2000) this.vz *= -1;
      }

      draw(ctx: CanvasRenderingContext2D, centerX: number, centerY: number, scale: number) {
        const x = centerX + (this.x / this.z) * scale;
        const y = centerY + (this.y / this.z) * scale;
        const size = (this.size / this.z) * scale;
        const alpha = Math.max(0, Math.min(1, 1 - this.z / 2000));

        ctx.fillStyle = this.color;
        ctx.globalAlpha = alpha * 0.6;
        ctx.beginPath();
        ctx.arc(x, y, Math.max(0.5, size), 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Initialize particles
    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    // Rotating geometric shapes
    const shapes = {
      rotation: 0,
      scale: 1,
    };

    const drawTetrahedron = (ctx: CanvasRenderingContext2D, centerX: number, centerY: number, rotation: number) => {
      const vertices = [
        { x: 0, y: -100, z: 0 },
        { x: -100, y: 50, z: 0 },
        { x: 100, y: 50, z: 0 },
        { x: 0, y: 0, z: 100 },
      ];

      // Apply rotation
      const rotated = vertices.map(v => {
        const cos = Math.cos(rotation);
        const sin = Math.sin(rotation);
        return {
          x: v.x * cos - v.z * sin,
          y: v.y,
          z: v.x * sin + v.z * cos,
        };
      });

      // Project and draw edges
      const projected = rotated.map(v => ({
        x: centerX + v.x,
        y: centerY + v.y,
        z: v.z,
      }));

      ctx.strokeStyle = '#06b6d4';
      ctx.globalAlpha = 0.3;
      ctx.lineWidth = 2;

      const edges = [[0, 1], [1, 2], [2, 0], [0, 3], [1, 3], [2, 3]];
      edges.forEach(([i, j]) => {
        ctx.beginPath();
        ctx.moveTo(projected[i].x, projected[i].y);
        ctx.lineTo(projected[j].x, projected[j].y);
        ctx.stroke();
      });

      // Draw vertices with glow
      ctx.globalAlpha = 0.8;
      projected.forEach(v => {
        ctx.fillStyle = '#06b6d4';
        ctx.beginPath();
        ctx.arc(v.x, v.y, 3, 0, Math.PI * 2);
        ctx.fill();
      });
    };

    // Animation loop
    let animationFrameId: number;
    const animate = () => {
      if (!ctx) return;

      // Clear canvas with semi-transparent background for trail effect
      ctx.fillStyle = 'rgba(15, 23, 41, 0.1)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.globalAlpha = 1;

      // Update and draw particles
      particles.forEach(particle => {
        particle.update();
        particle.draw(ctx, canvas.width / 2, canvas.height / 2, 100);
      });

      // Draw geometric shapes
      shapes.rotation += 0.002;
      ctx.globalAlpha = 0.5;
      drawTetrahedron(ctx, canvas.width / 2, canvas.height / 2, shapes.rotation);

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none opacity-70"
      style={{ background: 'transparent' }}
    />
  );
}
