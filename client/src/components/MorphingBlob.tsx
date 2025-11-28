import { useEffect, useRef } from 'react';

interface MorphingBlobProps {
  className?: string;
  duration?: number;
}

export function MorphingBlob({ className = '', duration = 20 }: MorphingBlobProps) {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!svgRef.current) return;

    const svg = svgRef.current;
    const path = svg.querySelector('path');
    if (!path) return;

    // Generate random morph keyframes
    const generatePath = () => {
      const points = [];
      for (let i = 0; i < 6; i++) {
        const angle = (i / 6) * Math.PI * 2;
        const radius = 40 + Math.random() * 30;
        points.push({
          x: 50 + Math.cos(angle) * radius,
          y: 50 + Math.sin(angle) * radius,
        });
      }
      
      let pathStr = `M ${points[0].x} ${points[0].y}`;
      for (let i = 1; i < points.length; i++) {
        const curr = points[i];
        const next = points[(i + 1) % points.length];
        const cpx = (curr.x + next.x) / 2;
        const cpy = (curr.y + next.y) / 2;
        pathStr += ` Q ${curr.x} ${curr.y} ${cpx} ${cpy}`;
      }
      pathStr += ' Z';
      return pathStr;
    };

    const paths = [generatePath(), generatePath(), generatePath()];
    let currentPath = 0;

    const animate = () => {
      if (!path) return;
      path.setAttribute('d', paths[currentPath]);
      path.style.animation = `morph ${duration}s infinite ease-in-out`;
      
      // Create keyframes
      const keyframes = `
        @keyframes morph {
          0%, 100% { d: path("${paths[0]}"); }
          50% { d: path("${paths[1]}"); }
          100% { d: path("${paths[2]}"); }
        }
      `;
      
      if (!document.querySelector('style[data-morph-animation]')) {
        const style = document.createElement('style');
        style.setAttribute('data-morph-animation', 'true');
        style.innerHTML = keyframes;
        document.head.appendChild(style);
      }
    };

    animate();
  }, [duration]);

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 100 100"
      className={`w-full h-full ${className}`}
      preserveAspectRatio="xMidYMid meet"
    >
      <path
        d="M 50 20 Q 80 20 90 50 Q 80 80 50 80 Q 20 80 10 50 Q 20 20 50 20 Z"
        fill="url(#blob-gradient)"
        opacity="0.6"
      />
      <defs>
        <linearGradient id="blob-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="hsl(210 90% 55%)" />
          <stop offset="50%" stopColor="hsl(200 85% 48%)" />
          <stop offset="100%" stopColor="hsl(240 30% 30%)" />
        </linearGradient>
      </defs>
    </svg>
  );
}
