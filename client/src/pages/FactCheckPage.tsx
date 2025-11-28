import { motion } from "framer-motion";
import { ClaimVerifier } from "@/components/ClaimVerifier";
import { FloatingChatButton } from "@/components/FloatingChatButton";
import { AIChatPanel } from "@/components/AIChatPanel";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight, Shield, Zap, Globe } from "lucide-react";

export default function FactCheckPage() {
  const [isChatOpen, setIsChatOpen] = useState(false);

  return (
    <div className="min-h-screen pt-24">
      {/* Hero Section */}
      <section className="py-20 px-6 bg-gradient-to-b from-cyan-900/20 via-background to-background">
        <div className="max-w-4xl mx-auto">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-block mb-6">
              <div className="px-4 py-2 rounded-full bg-gradient-to-r from-cyan-500/20 via-blue-500/20 to-purple-500/20 border border-cyan-500/50 backdrop-blur-sm">
                <span className="flex items-center gap-2 text-sm font-medium text-cyan-300">
                  <Zap className="w-4 h-4" />
                  Instant Claim Verification
                </span>
              </div>
            </div>
            <h1 className="text-5xl md:text-6xl font-heading font-bold mb-6 bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
              Verify Any Claim
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Paste any claim, rumor, or statement and get instant AI-powered verification with evidence-backed sources and detailed analysis
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <ClaimVerifier />
          </motion.div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 px-6 bg-gradient-to-b from-background via-blue-900/10 to-background">
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4">How TruthLine Works</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our advanced AI technology analyzes claims across multiple verification layers
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                num: "01",
                title: "Submit Your Claim",
                description: "Enter any claim, rumor, quote, or statement you want verified",
              },
              {
                num: "02",
                title: "AI Analysis",
                description: "Our AI searches credible sources and analyzes the claim from multiple angles",
              },
              {
                num: "03",
                title: "Get Your Verdict",
                description: "Receive a clear verdict (True/False/Misleading/Unverified) with evidence",
              },
            ].map((step, index) => (
              <motion.div
                key={index}
                className="p-8 rounded-xl bg-gradient-to-br from-slate-900/40 via-slate-800/30 to-slate-900/40 border border-cyan-500/20 backdrop-blur-md hover:border-cyan-500/50 transition-all"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="text-4xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent mb-4">
                  {step.num}
                </div>
                <h3 className="text-xl font-heading font-semibold mb-3">{step.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="py-24 px-6 bg-gradient-to-b from-background via-purple-900/10 to-background">
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4">Why Our Verdicts Matter</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {[
              {
                icon: Shield,
                title: "Credible Sources Only",
                description: "We verify claims against trusted fact-checking agencies, academic institutions, and reputable news organizations worldwide",
              },
              {
                icon: Zap,
                title: "Real-Time Web Search",
                description: "Our AI searches the latest information across thousands of credible sources to find the most current evidence",
              },
              {
                icon: Globe,
                title: "Transparent Evidence",
                description: "Every verdict comes with specific evidence points and direct links to trusted sources so you can verify independently",
              },
              {
                icon: Shield,
                title: "Confidence Levels",
                description: "We're honest about uncertainty. Each verdict includes a confidence score so you know how definitive our analysis is",
              },
            ].map((feature, index) => (
              <motion.div
                key={index}
                className="p-8 rounded-xl bg-gradient-to-br from-slate-900/40 via-slate-800/30 to-slate-900/40 border border-cyan-500/10 hover:border-cyan-500/30 transition-all"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
              >
                <feature.icon className="w-12 h-12 text-cyan-400 mb-4" />
                <h3 className="text-xl font-heading font-semibold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Other Tools Section */}
      <section className="py-24 px-6 bg-gradient-to-b from-background via-cyan-900/10 to-background border-t border-cyan-500/20">
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4">Explore More Verification Tools</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              TruthLine offers multiple ways to verify information and detect manipulation
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                title: "Screenshot Checker",
                description: "Upload screenshots of social media posts or news articles to automatically extract and verify text claims",
                href: "/screenshot",
              },
              {
                title: "Deepfake Scanner",
                description: "Detect AI-generated content and deepfakes using advanced multi-layer analysis of images and videos",
                href: "/deepfake",
              },
            ].map((tool, index) => (
              <motion.div
                key={index}
                className="p-8 rounded-xl bg-gradient-to-br from-slate-900/60 via-slate-800/40 to-slate-900/60 border border-cyan-500/30 hover:border-cyan-500/60 transition-all cursor-pointer group"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8 }}
              >
                <h3 className="text-2xl font-heading font-bold mb-3 group-hover:text-cyan-400 transition-colors">{tool.title}</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">{tool.description}</p>
                <Link href={tool.href}>
                  <Button variant="outline" className="font-medium">
                    Try Now
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-gradient-to-r from-cyan-900/30 via-blue-900/30 to-purple-900/30 border-y border-cyan-500/20">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-heading font-bold mb-4">Have More Questions?</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Chat with our AI assistant to learn more about fact-checking and media verification
            </p>
            <Button
              size="lg"
              className="text-base font-medium bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white border-0"
              onClick={() => setIsChatOpen(true)}
            >
              Ask Our AI Assistant
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Floating Chat */}
      <FloatingChatButton onClick={() => setIsChatOpen(true)} />
      <AIChatPanel isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
    </div>
  );
}
