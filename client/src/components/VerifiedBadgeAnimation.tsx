import { motion } from 'framer-motion';
import { CheckCircle2, XCircle, AlertTriangle, HelpCircle } from 'lucide-react';

interface VerifiedBadgeAnimationProps {
  verdict: 'true' | 'false' | 'misleading' | 'unverified';
  confidence: number;
}

const verdictConfig = {
  true: {
    icon: CheckCircle2,
    label: 'Verified True',
    color: 'text-green-500',
    glowColor: 'hsl(160 80% 50% / 0.4)',
  },
  false: {
    icon: XCircle,
    label: 'Verified False',
    color: 'text-red-500',
    glowColor: 'hsl(0 85% 60% / 0.4)',
  },
  misleading: {
    icon: AlertTriangle,
    label: 'Misleading',
    color: 'text-amber-500',
    glowColor: 'hsl(35 95% 60% / 0.4)',
  },
  unverified: {
    icon: HelpCircle,
    label: 'Unverified',
    color: 'text-gray-500',
    glowColor: 'hsl(240 5% 50% / 0.4)',
  },
};

export function VerifiedBadgeAnimation({ verdict, confidence }: VerifiedBadgeAnimationProps) {
  const config = verdictConfig[verdict];
  const Icon = config.icon;

  return (
    <motion.div
      className="relative w-24 h-24"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{
        duration: 0.8,
        type: 'spring',
        stiffness: 100,
      }}
    >
      {/* Glow halo */}
      <motion.div
        className="absolute inset-0 rounded-full"
        style={{ background: config.glowColor, filter: 'blur(16px)' }}
        animate={{
          scale: [0.8, 1.2, 0.8],
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{
          duration: 2.5,
          repeat: Infinity,
        }}
      />

      {/* Icon container */}
      <motion.div
        className="relative w-full h-full flex items-center justify-center"
        animate={{
          rotate: 360,
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'linear',
        }}
      >
        <Icon className={`w-full h-full ${config.color}`} strokeWidth={1.5} />
      </motion.div>

      {/* Confidence badge */}
      <motion.div
        className="absolute -bottom-2 -right-2 bg-primary text-primary-foreground rounded-full px-2 py-1 text-xs font-bold"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.4, duration: 0.4 }}
      >
        {Math.round(confidence)}%
      </motion.div>
    </motion.div>
  );
}
