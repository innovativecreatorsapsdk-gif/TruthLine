import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { Loader2, Search } from "lucide-react";
import { motion } from "framer-motion";
import { EnhancedVerdictDisplay } from "./EnhancedVerdictDisplay";
import { SearchLoader3DCanvas } from "./SearchLoader3DCanvas";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import type { FactCheck } from "@shared/schema";

export function ClaimVerifier() {
  const [claim, setClaim] = useState("");
  const [result, setResult] = useState<FactCheck | null>(null);

  const verifyMutation = useMutation({
    mutationFn: async (claimText: string) => {
      const response = await apiRequest("POST", "/api/fact-check", { claim: claimText });
      const data = await response.json() as FactCheck;
      return data;
    },
    onSuccess: (data) => {
      setResult(data);
    },
    onError: (error) => {
      console.error("Verification error:", error);
    },
  });

  const handleVerify = () => {
    if (claim.trim().length < 10) return;
    setResult(null);
    verifyMutation.mutate(claim);
  };

  return (
    <div className="w-full max-w-3xl mx-auto space-y-8">
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        <Card className="p-8 shadow-lg bg-gradient-to-br from-blue-950/50 via-purple-900/40 to-blue-900/50 backdrop-blur-sm border border-blue-500/20">
          <div className="space-y-4">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-primary/10 rounded-full">
                <Search className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="text-2xl font-heading font-bold">Verify a Claim</h3>
                <p className="text-sm text-muted-foreground">
                  Paste any claim, rumor, or statement below
                </p>
              </div>
            </div>

            <Textarea
              placeholder="Example: COVID-19 vaccines contain microchips..."
              value={claim}
              onChange={(e) => setClaim(e.target.value)}
              className="min-h-32 text-base resize-none"
              data-testid="input-claim"
            />

            <Button
              onClick={handleVerify}
              disabled={claim.trim().length < 10 || verifyMutation.isPending}
              className="w-full font-medium text-base h-12"
              data-testid="button-verify-claim"
            >
              {verifyMutation.isPending ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Analyzing Claim...
                </>
              ) : (
                <>
                  <Search className="w-4 h-4 mr-2" />
                  Verify Claim
                </>
              )}
            </Button>

            {verifyMutation.isError && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-sm text-destructive text-center"
                data-testid="text-error"
              >
                Failed to verify claim. Please try again.
              </motion.p>
            )}
          </div>
        </Card>
      </motion.div>

      <SearchLoader3DCanvas isLoading={verifyMutation.isPending} />
      
      {result && (
        <EnhancedVerdictDisplay 
          factCheck={result} 
          isLoading={verifyMutation.isPending}
          onRetry={() => handleVerify()}
        />
      )}
    </div>
  );
}
