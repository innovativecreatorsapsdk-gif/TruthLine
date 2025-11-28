import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ExternalLink } from "lucide-react";
import { motion } from "framer-motion";

interface SourceCardProps {
  name: string;
  description: string;
  url: string;
  category: string;
  index: number;
}

export function SourceCard({ name, description, url, category, index }: SourceCardProps) {
  return (
    <motion.a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: index * 0.05 }}
      whileHover={{ y: -4 }}
      data-testid={`card-source-${index}`}
    >
      <Card className="h-full hover-elevate active-elevate-2 transition-all duration-200 cursor-pointer">
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between gap-2">
            <CardTitle className="text-lg font-heading">{name}</CardTitle>
            <ExternalLink className="w-4 h-4 text-muted-foreground flex-shrink-0 mt-1" />
          </div>
          <div className="mt-1">
            <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-1 rounded-md">
              {category}
            </span>
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
        </CardContent>
      </Card>
    </motion.a>
  );
}
