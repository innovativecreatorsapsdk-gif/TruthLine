import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

interface AnimatedRadialProgressProps {
  confidence: number;
  verdict: string;
}

const verdictColors = {
  true: { circle: '#10b981', glow: '#10b98144' },
  false: { circle: '#ef4444', glow: '#ef444444' },
  misleading: { circle: '#f59e0b', glow: '#f59e0b44' },
  unverified: { circle: '#6b7280', glow: '#6b728044' },
};

export function AnimatedRadialProgress({ confidence, verdict }: AnimatedRadialProgressProps) {
  const svgRef = useRef<SVGCircleElement>(null);
  const colors = verdictColors[verdict as keyof typeof verdictColors] || verdictColors.unverified;
  const circumference = 2 * Math.PI * 45;
  const offset = circumference - (confidence / 100) * circumference;

  useEffect(() => {
    if (svgRef.current) {
      const circle = svgRef.current;
      circle.style.strokeDashoffset = circumference.toString();
      
      const animate = () => {
        circle.style.transition = 'stroke-dashoffset 1.2s cubic-bezier(0.34, 1.56, 0.64, 1)';
        circle.style.strokeDashoffset = offset.toString();
      };
      
      requestAnimationFrame(animate);
    }
  }, [confidence, offset, circumference]);

  return (
    <div className="relative w-32 h-32 flex items-center justify-center">
      {/* Glow effect */}
      <motion.div
        className="absolute inset-0 rounded-full"
        style={{ background: colors.glow, filter: 'blur(12px)' }}
        animate={{ opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 3, repeat: Infinity }}
      />
      
      {/* SVG Circle */}
      <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 120 120">
        {/* Background circle */}
        <circle
          cx="60"
          cy="60"
          r="45"
          fill="none"
          stroke="hsl(240 15% 20%)"
          strokeWidth="3"
        />
        
        {/* Progress circle */}
        <circle
          ref={svgRef}
          cx="60"
          cy="60"
          r="45"
          fill="none"
          stroke={colors.circle}
          strokeWidth="3"
          strokeDasharray={circumference}
          filter="url(#glow-filter)"
        />
        
        {/* Glow filter */}
        <defs>
          <filter id="glow-filter">
            <feGaussianBlur stdDeviation="2" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
      </svg>
      
      {/* Center text */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <div className="text-center">
          <div className="text-3xl font-bold text-primary">
            {Math.round(confidence)}
            <span className="text-xl ml-0.5">%</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
