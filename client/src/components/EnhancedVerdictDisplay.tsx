import { useState, useEffect } from 'react';
import { CheckCircle2, XCircle, AlertTriangle, HelpCircle, RotateCcw, ExternalLink } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import type { FactCheck } from '@shared/schema';

interface EnhancedVerdictDisplayProps {
  factCheck: FactCheck;
  isLoading?: boolean;
  onRetry?: () => void;
}

export function EnhancedVerdictDisplay({
  factCheck,
  isLoading = false,
  onRetry,
}: EnhancedVerdictDisplayProps) {
  const [displayConfidence, setDisplayConfidence] = useState(0);

  // Normalize verdict
  const getVerdict = (): 'true' | 'false' | 'misleading' | 'unverified' => {
    const v = String(factCheck?.verdict || 'unverified').toLowerCase().trim();
    if (['true', 'false', 'misleading', 'unverified'].includes(v)) {
      return v as 'true' | 'false' | 'misleading' | 'unverified';
    }
    return 'unverified';
  };

  const verdict = getVerdict();
  const confidence = Math.max(0, Math.min(100, Number(factCheck?.confidence) || 0));

  useEffect(() => {
    let current = 0;
    const timer = setInterval(() => {
      current += confidence / 20;
      if (current >= confidence) {
        setDisplayConfidence(confidence);
        clearInterval(timer);
      } else {
        setDisplayConfidence(Math.round(current));
      }
    }, 30);

    return () => clearInterval(timer);
  }, [confidence]);

  const getVerdictInfo = () => {
    switch (verdict) {
      case 'true':
        return {
          icon: CheckCircle2,
          label: 'YES, TRUE',
          answer: 'YES',
          color: 'text-green-500',
          bgColor: 'from-green-900/30 to-green-800/20',
          badgeColor: 'bg-green-500/20 text-green-300',
        };
      case 'false':
        return {
          icon: XCircle,
          label: 'NO, FALSE',
          answer: 'NO',
          color: 'text-red-500',
          bgColor: 'from-red-900/30 to-red-800/20',
          badgeColor: 'bg-red-500/20 text-red-300',
        };
      case 'misleading':
        return {
          icon: AlertTriangle,
          label: 'PARTIALLY TRUE',
          answer: 'PARTIAL',
          color: 'text-amber-500',
          bgColor: 'from-amber-900/30 to-amber-800/20',
          badgeColor: 'bg-amber-500/20 text-amber-300',
        };
      default:
        return {
          icon: HelpCircle,
          label: 'UNVERIFIED',
          answer: '?',
          color: 'text-gray-500',
          bgColor: 'from-gray-900/30 to-gray-800/20',
          badgeColor: 'bg-gray-500/20 text-gray-300',
        };
    }
  };

  const config = getVerdictInfo();
  const Icon = config.icon;

  return (
    <motion.div
      initial={{ scale: 0.8, opacity: 0, y: 20 }}
      animate={{ scale: 1, opacity: 1, y: 0 }}
      transition={{ duration: 0.6, type: 'spring' }}
    >
      <Card className="bg-gradient-to-br from-slate-900/80 via-slate-800/60 to-slate-900/80 border border-cyan-500/20 backdrop-blur-xl shadow-2xl">
        <CardHeader>
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-4">
              <motion.div
                className={`p-4 rounded-xl bg-gradient-to-br ${config.bgColor}`}
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Icon className={`w-12 h-12 ${config.color}`} />
              </motion.div>
              <div>
                <CardTitle className="text-4xl font-heading font-bold" data-testid="text-verdict-label">
                  {config.answer}
                </CardTitle>
                <p className="text-sm text-muted-foreground mt-1">{config.label}</p>
              </div>
            </div>

            {/* Confidence badge */}
            {displayConfidence > 0 && (
              <Badge variant="secondary" className={`px-4 py-2 text-lg font-bold ${config.badgeColor}`} data-testid="badge-confidence">
                {displayConfidence}%
              </Badge>
            )}
          </div>
        </CardHeader>

        <CardContent className="space-y-6">
          {/* Summary */}
          {factCheck?.summary && (
            <div className="space-y-2">
              <h4 className="font-heading font-semibold text-lg">Analysis</h4>
              <p className="text-foreground leading-relaxed" data-testid="text-summary">
                {factCheck.summary}
              </p>
            </div>
          )}

          {/* Evidence */}
          {factCheck?.evidence && Array.isArray(factCheck.evidence) && factCheck.evidence.length > 0 && (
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
                    className="flex gap-2 p-3 rounded-lg bg-slate-800/50 border border-slate-700/50"
                    initial={{ x: -10, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.2 + index * 0.1 }}
                    data-testid={`text-evidence-${index}`}
                  >
                    <span className="text-primary mt-1 flex-shrink-0">•</span>
                    <span className="text-foreground leading-relaxed flex-1">{item}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          )}

          {/* Sources */}
          {factCheck?.sources && Array.isArray(factCheck.sources) && factCheck.sources.length > 0 && (
            <motion.div
              className="space-y-3"
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              <h4 className="font-heading font-semibold text-lg">Trusted Sources</h4>
              <div className="space-y-2">
                {factCheck.sources.map((source, index) => (
                  <motion.a
                    key={index}
                    href={source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block p-4 rounded-lg bg-gradient-to-r from-cyan-900/20 via-blue-900/20 to-purple-900/20 border border-cyan-500/20 hover:border-cyan-500/50 hover-elevate transition-all group"
                    initial={{ x: -10, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.4 + index * 0.1 }}
                    data-testid={`link-source-${index}`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-cyan-400 group-hover:text-cyan-300 transition-colors">
                          {source.title}
                        </p>
                        <p className="text-xs text-muted-foreground truncate mt-1">{source.url}</p>
                      </div>
                      <ExternalLink className="w-4 h-4 text-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0 mt-1" />
                    </div>
                  </motion.a>
                ))}
              </div>
            </motion.div>
          )}

          {/* Error state - only show if truly unverified and no confidence */}
          {verdict === 'unverified' && displayConfidence === 0 && (
            <div className="p-4 rounded-lg bg-yellow-900/20 border border-yellow-500/30 space-y-4">
              <p className="text-yellow-300 text-sm">
                Data unavailable — unable to find sufficient sources to verify this claim. Please try a different claim or retry.
              </p>
              {onRetry && (
                <Button
                  onClick={onRetry}
                  className="w-full gap-2"
                  variant="default"
                  data-testid="button-retry-verification"
                >
                  <RotateCcw className="w-4 h-4" />
                  Retry
                </Button>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}
