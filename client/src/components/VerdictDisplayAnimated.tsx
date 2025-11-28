import { useState, useEffect } from 'react';
import { CheckCircle2, XCircle, AlertTriangle, HelpCircle, RotateCcw, ExternalLink } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { AnimatedParticles } from './AnimatedParticles';
import type { FactCheck } from '@shared/schema';

interface VerdictDisplayAnimatedProps {
  factCheck: FactCheck;
  isLoading?: boolean;
  onRetry?: () => void;
}

const verdictConfig = {
  true: {
    icon: CheckCircle2,
    label: 'Yes, True',
    answer: 'YES',
    color: 'text-green-500',
    bgColor: 'bg-green-500/10',
    badgeVariant: 'default' as const,
  },
  false: {
    icon: XCircle,
    label: 'No, False',
    answer: 'NO',
    color: 'text-red-500',
    bgColor: 'bg-red-500/10',
    badgeVariant: 'destructive' as const,
  },
  misleading: {
    icon: AlertTriangle,
    label: 'Partially True',
    answer: 'PARTIAL',
    color: 'text-amber-500',
    bgColor: 'bg-amber-500/10',
    badgeVariant: 'secondary' as const,
  },
  unverified: {
    icon: HelpCircle,
    label: 'Unverified',
    answer: '?',
    color: 'text-gray-500',
    bgColor: 'bg-gray-500/10',
    badgeVariant: 'outline' as const,
  },
};

export function VerdictDisplayAnimated({
  factCheck,
  isLoading = false,
  onRetry,
}: VerdictDisplayAnimatedProps) {
  const [isResolving, setIsResolving] = useState(false);

  useEffect(() => {
    setIsResolving(true);
    const timer = setTimeout(() => setIsResolving(false), 2000);
    return () => clearTimeout(timer);
  }, [factCheck.id]);

  const config = verdictConfig[factCheck.verdict as keyof typeof verdictConfig] || verdictConfig.unverified;
  const Icon = config.icon;

  // Fallback UI for unverified/error state
  if (factCheck.verdict === 'unverified' && factCheck.confidence === 0) {
    return (
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.4, type: 'spring' }}
      >
        <Card className="border-2 border-blue-500/30 bg-gradient-to-br from-blue-950/50 via-purple-950/40 to-blue-900/50 backdrop-blur-sm">
          <CardHeader className="pb-4">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-full ${config.bgColor}`}>
                  <HelpCircle className={`w-8 h-8 ${config.color}`} />
                </div>
                <div>
                  <CardTitle className="text-2xl font-heading">Unable to Verify</CardTitle>
                  <Badge variant="outline" className="mt-1">
                    Confidence unavailable
                  </Badge>
                </div>
              </div>
            </div>
          </CardHeader>

          <CardContent className="space-y-6">
            <div className="flex justify-center mb-6">
              <div className="text-center">
                <div className="w-20 h-20 rounded-full border-2 border-dashed border-primary/50 flex items-center justify-center animate-pulse">
                  <span className="text-2xl font-bold text-primary">?</span>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <h4 className="font-heading font-semibold text-lg">Why This Happened</h4>
              <p className="text-muted-foreground leading-relaxed">
                {factCheck.summary || 'We encountered an issue while searching for reliable sources to verify this claim. This could be due to API availability, network issues, or a temporary service interruption.'}
              </p>
            </div>

            <div className="flex gap-3 pt-4">
              {onRetry && (
                <Button
                  onClick={onRetry}
                  className="flex-1 gap-2"
                  variant="default"
                  data-testid="button-retry-verification"
                >
                  <RotateCcw className="w-4 h-4" />
                  Retry Verification
                </Button>
              )}
              <Button
                variant="outline"
                className="flex-1"
                asChild
                data-testid="button-help-sources"
              >
                <a href="/sources" target="_blank" rel="noopener noreferrer">
                  View Trusted Sources
                </a>
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.4, type: 'spring' }}
    >
      <Card className="border-2 border-blue-500/30 bg-gradient-to-br from-blue-950/50 via-purple-950/40 to-blue-900/50 backdrop-blur-sm overflow-hidden relative">
        {/* Animated particles in background */}
        <div className="absolute inset-0 opacity-20">
          <AnimatedParticles isResolving={isResolving} verdict={factCheck.verdict} />
        </div>

        <CardHeader className="pb-4 relative z-10">
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <div className="flex items-center gap-4">
              <motion.div
                className={`p-3 rounded-full ${config.bgColor}`}
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Icon className={`w-10 h-10 ${config.color}`} />
              </motion.div>
              <div>
                <CardTitle className="text-3xl font-heading font-bold" data-testid="text-verdict-label">
                  {config.answer}
                </CardTitle>
                <p className="text-sm text-muted-foreground mt-1">{config.label}</p>
              </div>
            </div>

            {/* Confidence badge */}
            {factCheck.confidence > 0 && (
              <Badge variant="secondary" className="px-4 py-2 text-sm" data-testid="badge-confidence">
                {Math.round(factCheck.confidence)}% Confidence
              </Badge>
            )}
          </div>
        </CardHeader>

        <CardContent className="space-y-6 relative z-10">
          {/* Summary */}
          <div className="space-y-2">
            <h4 className="font-heading font-semibold text-lg">Analysis</h4>
            <p className="text-foreground leading-relaxed" data-testid="text-summary">
              {factCheck.summary}
            </p>
          </div>

          {/* Evidence */}
          {factCheck.evidence && factCheck.evidence.length > 0 && (
            <motion.div
              className="space-y-3"
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              <h4 className="font-heading font-semibold text-lg">Key Evidence</h4>
              <ul className="space-y-2">
                {factCheck.evidence.map((item, index) => (
                  <motion.li
                    key={index}
                    className="flex gap-2"
                    initial={{ x: -10, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.2 + index * 0.1 }}
                    data-testid={`text-evidence-${index}`}
                  >
                    <span className="text-primary mt-1">•</span>
                    <span className="text-foreground leading-relaxed flex-1">{item}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          )}

          {/* Sources */}
          {factCheck.sources && factCheck.sources.length > 0 && (
            <motion.div
              className="space-y-3"
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              <h4 className="font-heading font-semibold text-lg">Sources Used</h4>
              <div className="space-y-2">
                {factCheck.sources.map((source, index) => (
                  <motion.a
                    key={index}
                    href={source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block p-4 rounded-lg bg-gradient-to-r from-blue-900/30 via-cyan-900/20 to-blue-900/30 border border-cyan-500/20 hover-elevate transition-all group"
                    initial={{ x: -10, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.4 + index * 0.1 }}
                    data-testid={`link-source-${index}`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-primary group-hover:text-cyan-400 transition-colors">
                          {source.title}
                        </p>
                        <p className="text-xs text-muted-foreground truncate mt-1">{source.url}</p>
                      </div>
                      <ExternalLink className="w-4 h-4 text-primary opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0 mt-1" />
                    </div>
                  </motion.a>
                ))}
              </div>
            </motion.div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}
