import { CheckCircle2, XCircle, AlertTriangle, HelpCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { motion } from "framer-motion";
import type { FactCheck } from "@shared/schema";

interface VerdictDisplayProps {
  factCheck: FactCheck;
}

export function VerdictDisplay({ factCheck }: VerdictDisplayProps) {
  const verdictConfig = {
    true: {
      icon: CheckCircle2,
      label: "True",
      color: "text-green-600",
      bgColor: "bg-green-50",
      badgeVariant: "default" as const,
    },
    false: {
      icon: XCircle,
      label: "False",
      color: "text-red-600",
      bgColor: "bg-red-50",
      badgeVariant: "destructive" as const,
    },
    misleading: {
      icon: AlertTriangle,
      label: "Misleading",
      color: "text-orange-600",
      bgColor: "bg-orange-50",
      badgeVariant: "secondary" as const,
    },
    unverified: {
      icon: HelpCircle,
      label: "Unverified",
      color: "text-gray-600",
      bgColor: "bg-gray-50",
      badgeVariant: "outline" as const,
    },
  };

  const config = verdictConfig[factCheck.verdict as keyof typeof verdictConfig] || verdictConfig.unverified;
  const Icon = config.icon;

  return (
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.4, type: "spring" }}
    >
      <Card className="border-2 border-blue-500/30 bg-gradient-to-br from-blue-950/50 via-purple-950/40 to-blue-900/50 backdrop-blur-sm" data-testid="card-verdict">
        <CardHeader className="pb-4">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className={`p-2 rounded-full ${config.bgColor}`}>
                <Icon className={`w-8 h-8 ${config.color}`} data-testid="icon-verdict" />
              </div>
              <div>
                <CardTitle className="text-2xl font-heading">Verdict</CardTitle>
                <Badge variant={config.badgeVariant} className="mt-1" data-testid="badge-verdict">
                  {config.label}
                </Badge>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm text-muted-foreground">Confidence</p>
              <p className="text-2xl font-bold font-heading" data-testid="text-confidence">
                {factCheck.confidence}%
              </p>
            </div>
          </div>
        </CardHeader>

        <CardContent className="space-y-6">
          {/* Confidence Meter */}
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Confidence Score</span>
              <span className="font-medium">{factCheck.confidence}%</span>
            </div>
            <Progress value={factCheck.confidence} className="h-2" data-testid="progress-confidence" />
          </div>

          {/* Summary */}
          <div className="space-y-2">
            <h4 className="font-heading font-semibold text-lg">Summary</h4>
            <p className="text-foreground leading-relaxed" data-testid="text-summary">
              {factCheck.summary}
            </p>
          </div>

          {/* Evidence */}
          {factCheck.evidence && factCheck.evidence.length > 0 && (
            <div className="space-y-3">
              <h4 className="font-heading font-semibold text-lg">Evidence</h4>
              <ul className="space-y-2">
                {factCheck.evidence.map((item, index) => (
                  <li key={index} className="flex gap-2" data-testid={`text-evidence-${index}`}>
                    <span className="text-primary mt-1">•</span>
                    <span className="text-foreground leading-relaxed flex-1">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Sources */}
          {factCheck.sources && factCheck.sources.length > 0 && (
            <div className="space-y-3">
              <h4 className="font-heading font-semibold text-lg">Sources</h4>
              <div className="space-y-2">
                {factCheck.sources.map((source, index) => (
                  <a
                    key={index}
                    href={source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block p-3 rounded-md bg-accent hover-elevate active-elevate-2 transition-colors"
                    data-testid={`link-source-${index}`}
                  >
                    <p className="font-medium text-accent-foreground">{source.title}</p>
                    <p className="text-sm text-muted-foreground truncate">{source.url}</p>
                  </a>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}
