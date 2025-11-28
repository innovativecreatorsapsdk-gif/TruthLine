import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { TrendingUp, Calendar } from "lucide-react";
import { motion } from "framer-motion";
import { format } from "date-fns";
import { Link } from "wouter";
import type { FactCheck } from "@shared/schema";

interface TrendingCardProps {
  factCheck: FactCheck;
  index: number;
}

export function TrendingCard({ factCheck, index }: TrendingCardProps) {
  // Normalize verdict to ensure it matches the colors mapping
  const normalizedVerdict = String(factCheck.verdict || "unverified").toLowerCase().trim();
  
  const verdictColors: Record<string, string> = {
    true: "bg-green-100 text-green-800 border-green-200",
    false: "bg-red-100 text-red-800 border-red-200",
    misleading: "bg-orange-100 text-orange-800 border-orange-200",
    unverified: "bg-gray-100 text-gray-800 border-gray-200",
  };

  return (
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -4 }}
      data-testid={`card-trending-${index}`}
    >
      <Card className="h-full hover-elevate transition-all duration-200 cursor-pointer">
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-primary" />
              <Badge
                variant="outline"
                className={verdictColors[normalizedVerdict] || verdictColors.unverified}
                data-testid={`badge-verdict-${index}`}
              >
                {normalizedVerdict.charAt(0).toUpperCase() + normalizedVerdict.slice(1)}
              </Badge>
            </div>
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <Calendar className="w-3 h-3" />
              <span>{format(new Date(factCheck.createdAt), "MMM d")}</span>
            </div>
          </div>
        </CardHeader>

        <CardContent className="pb-4">
          <h3
            className="font-heading font-semibold text-lg leading-snug line-clamp-3"
            data-testid={`text-claim-${index}`}
          >
            {factCheck.claim}
          </h3>
          <p className="text-sm text-muted-foreground mt-2 line-clamp-2">
            {factCheck.summary}
          </p>
        </CardContent>

        <CardFooter>
          <Link href={`/fact-check/${factCheck.id}`} className="w-full">
            <Button
              variant="ghost"
              className="w-full"
              data-testid={`button-view-analysis-${index}`}
            >
              View Full Analysis
            </Button>
          </Link>
        </CardFooter>
      </Card>
    </motion.div>
  );
}
