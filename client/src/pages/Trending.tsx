import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { TrendingCard } from "@/components/TrendingCard";
import { FloatingChatButton } from "@/components/FloatingChatButton";
import { AIChatPanel } from "@/components/AIChatPanel";
import { Skeleton } from "@/components/ui/skeleton";
import { TrendingUp } from "lucide-react";
import { motion } from "framer-motion";
import type { FactCheck } from "@shared/schema";

export default function Trending() {
  const [isChatOpen, setIsChatOpen] = useState(false);

  const { data: trending, isLoading } = useQuery<FactCheck[]>({
    queryKey: ["/api/trending"],
  });

  return (
    <div className="min-h-screen pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="p-3 bg-primary/10 rounded-full">
              <TrendingUp className="w-8 h-8 text-primary" />
            </div>
            <h1 className="text-4xl md:text-5xl font-heading font-bold" data-testid="text-page-title">
              Trending Claims
            </h1>
          </div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Recently verified claims and fact-checks from our community
          </p>
        </motion.div>

        {/* Trending Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {[...Array(6)].map((_, i) => (
              <Skeleton key={i} className="h-64 rounded-lg" />
            ))}
          </div>
        ) : trending && trending.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6" data-testid="grid-trending">
            {trending.map((factCheck, index) => (
              <TrendingCard key={factCheck.id} factCheck={factCheck} index={index} />
            ))}
          </div>
        ) : (
          <motion.div
            className="text-center py-20"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            data-testid="text-no-claims"
          >
            <TrendingUp className="w-16 h-16 mx-auto mb-4 text-muted-foreground opacity-50" />
            <h3 className="text-xl font-heading font-semibold mb-2">No Trending Claims Yet</h3>
            <p className="text-muted-foreground">
              Be the first to verify a claim and it will appear here!
            </p>
          </motion.div>
        )}
      </div>

      {/* Floating Chat Button */}
      <FloatingChatButton onClick={() => setIsChatOpen(true)} />
      
      {/* AI Chat Panel */}
      <AIChatPanel isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
    </div>
  );
}
