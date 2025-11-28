import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';

interface SearchLoader3DCanvasProps {
  isLoading: boolean;
}

export function SearchLoader3DCanvas({ isLoading }: SearchLoader3DCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const timeRef = useRef(0);

  useEffect(() => {
    if (!isLoading) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = 200;
    canvas.height = 200;

    const animate = () => {
      const time = timeRef.current;
      timeRef.current += 0.02;

      // Clear canvas
      ctx.fillStyle = 'rgba(15, 23, 41, 0.1)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2;

      // Draw rotating octahedron
      const vertices = [
        { x: 50, y: 0, z: 0 },
        { x: -50, y: 0, z: 0 },
        { x: 0, y: 50, z: 0 },
        { x: 0, y: -50, z: 0 },
        { x: 0, y: 0, z: 50 },
        { x: 0, y: 0, z: -50 },
      ];

      // Apply rotation
      const cos1 = Math.cos(time);
      const sin1 = Math.sin(time);
      const cos2 = Math.cos(time * 0.7);
      const sin2 = Math.sin(time * 0.7);

      const rotated = vertices.map(v => {
        // Rotate around Y axis
        let x = v.x * cos1 - v.z * sin1;
        let z = v.x * sin1 + v.z * cos1;

        // Rotate around X axis
        let y = v.y * cos2 - z * sin2;
        z = v.y * sin2 + z * cos2;

        return { x, y, z };
      });

      // Project to 2D
      const projected = rotated.map(v => ({
        x: centerX + v.x,
        y: centerY + v.y,
        depth: v.z,
      }));

      // Draw edges
      ctx.strokeStyle = '#06b6d4';
      ctx.lineWidth = 2;
      ctx.globalAlpha = 0.4;

      const edges = [
        [0, 4], [0, 5], [1, 4], [1, 5], [2, 4], [2, 5], [3, 4], [3, 5],
        [0, 2], [0, 3], [1, 2], [1, 3],
      ];

      edges.forEach(([i, j]) => {
        ctx.beginPath();
        ctx.moveTo(projected[i].x, projected[i].y);
        ctx.lineTo(projected[j].x, projected[j].y);
        ctx.stroke();
      });

      // Draw vertices with glow
      ctx.globalAlpha = 0.8;
      projected.forEach((v, i) => {
        const gradient = ctx.createRadialGradient(v.x, v.y, 0, v.x, v.y, 6);
        gradient.addColorStop(0, '#06b6d4');
        gradient.addColorStop(1, 'rgba(6, 182, 212, 0)');
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(v.x, v.y, 6, 0, Math.PI * 2);
        ctx.fill();
      });

      requestAnimationFrame(animate);
    };

    animate();
  }, [isLoading]);

  if (!isLoading) return null;

  return (
    <motion.div
      className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />

      {/* 3D Canvas */}
      <div className="relative flex flex-col items-center gap-6">
        <canvas
          ref={canvasRef}
          className="w-48 h-48"
          style={{ filter: 'drop-shadow(0 0 20px rgba(6, 182, 212, 0.3))' }}
        />

        {/* Loading text */}
        <motion.div
          className="text-center"
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <p className="text-primary font-heading text-lg">Analyzing Claim...</p>
          <p className="text-muted-foreground text-sm mt-2">Searching trusted sources</p>
        </motion.div>
      </div>
    </motion.div>
  );
}
