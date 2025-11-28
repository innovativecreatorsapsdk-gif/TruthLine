import { useState } from "react";
import { useParams, useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { EnhancedVerdictDisplay } from "@/components/EnhancedVerdictDisplay";
import { FloatingChatButton } from "@/components/FloatingChatButton";
import { AIChatPanel } from "@/components/AIChatPanel";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";
import type { FactCheck } from "@shared/schema";

export default function FactCheckDetail() {
  const { id } = useParams();
  const [, setLocation] = useLocation();
  const [isChatOpen, setIsChatOpen] = useState(false);

  const { data: factCheck, isLoading, error } = useQuery<FactCheck>({
    queryKey: [`/api/fact-check`, id],
    enabled: !!id,
  });

  if (!id) {
    return (
      <div className="min-h-screen pt-32 pb-20 px-6">
        <div className="max-w-4xl mx-auto">
          <p className="text-center text-red-500">Invalid fact-check ID</p>
          <Button onClick={() => setLocation("/trending")} className="mt-4">
            Back to Trending
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-32 pb-20 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
        >
          <Button
            variant="ghost"
            className="mb-6 gap-2"
            onClick={() => setLocation("/trending")}
            data-testid="button-back-trending"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Trending
          </Button>

          {isLoading ? (
            <div className="space-y-4">
              <Skeleton className="h-64 rounded-lg" />
            </div>
          ) : error || !factCheck ? (
            <motion.div
              className="text-center py-20"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <h3 className="text-xl font-heading font-semibold mb-2">
                Fact-check not found
              </h3>
              <p className="text-muted-foreground mb-6">
                The fact-check you're looking for doesn't exist or has been removed.
              </p>
              <Button onClick={() => setLocation("/trending")}>
                Back to Trending Claims
              </Button>
            </motion.div>
          ) : (
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.3 }}
            >
              <EnhancedVerdictDisplay factCheck={factCheck} />
            </motion.div>
          )}
        </motion.div>
      </div>

      <FloatingChatButton onClick={() => setIsChatOpen(true)} />
      <AIChatPanel isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
    </div>
  );
}
