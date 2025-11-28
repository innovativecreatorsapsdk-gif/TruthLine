import { useState } from "react";
import { ScreenshotUploader } from "@/components/ScreenshotUploader";
import { FloatingChatButton } from "@/components/FloatingChatButton";
import { AIChatPanel } from "@/components/AIChatPanel";
import { Image as ImageIcon } from "lucide-react";
import { motion } from "framer-motion";

export default function ScreenshotChecker() {
  const [isChatOpen, setIsChatOpen] = useState(false);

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
              <ImageIcon className="w-8 h-8 text-primary" />
            </div>
            <h1 className="text-4xl md:text-5xl font-heading font-bold" data-testid="text-page-title">
              Screenshot Fact-Checker
            </h1>
          </div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Upload screenshots of social media posts, news articles, or any image containing claims for AI-powered verification
          </p>
        </motion.div>

        {/* Screenshot Uploader */}
        <ScreenshotUploader />

        {/* How It Works */}
        <motion.div
          className="max-w-3xl mx-auto mt-16 bg-gradient-to-r from-blue-900/40 via-purple-900/40 to-blue-900/40 backdrop-blur-sm rounded-lg p-8"
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
        >
          <h2 className="text-2xl font-heading font-bold mb-6 text-center">
            How Screenshot Verification Works
          </h2>
          <div className="space-y-4 text-muted-foreground">
            <div className="flex gap-3">
              <span className="text-primary font-bold">1.</span>
              <p className="leading-relaxed">
                <strong className="text-foreground">Upload Your Screenshot:</strong> Drag and drop or click to select an image containing text claims you want to verify.
              </p>
            </div>
            <div className="flex gap-3">
              <span className="text-primary font-bold">2.</span>
              <p className="leading-relaxed">
                <strong className="text-foreground">AI Text Extraction:</strong> Our AI automatically extracts text from the image using advanced OCR technology.
              </p>
            </div>
            <div className="flex gap-3">
              <span className="text-primary font-bold">3.</span>
              <p className="leading-relaxed">
                <strong className="text-foreground">Claim Analysis:</strong> The extracted claims are verified against trusted sources using web search and fact-checking databases.
              </p>
            </div>
            <div className="flex gap-3">
              <span className="text-primary font-bold">4.</span>
              <p className="leading-relaxed">
                <strong className="text-foreground">Get Detailed Results:</strong> Receive a comprehensive verdict with evidence, sources, and confidence scores.
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Floating Chat Button */}
      <FloatingChatButton onClick={() => setIsChatOpen(true)} />
      
      {/* AI Chat Panel */}
      <AIChatPanel isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
    </div>
  );
}
