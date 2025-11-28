import { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowRight, Shield, Zap, Globe, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { ClaimVerifier } from "@/components/ClaimVerifier";
import { FloatingChatButton } from "@/components/FloatingChatButton";
import { AIChatPanel } from "@/components/AIChatPanel";
import { StarfieldBackground } from "@/components/StarfieldBackground";
import { MorphingBlob } from "@/components/MorphingBlob";
import { Canvas3DHero } from "@/components/Canvas3DHero";

export default function Home() {
  const [isChatOpen, setIsChatOpen] = useState(false);

  return (
    <div className="min-h-screen relative">
      {/* Hero Section with 3D Canvas Background */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden pt-20">
        {/* 3D Particle Canvas */}
        <Canvas3DHero />
        
        {/* Gradient overlay for better text contrast */}
        <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-transparent to-background" />

        {/* Hero Content */}
        <div className="relative z-10 max-w-4xl mx-auto text-center px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            {/* Badge */}
            <motion.div
              className="inline-block mb-6"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
            >
              <div className="px-4 py-2 rounded-full bg-gradient-to-r from-cyan-500/20 via-blue-500/20 to-purple-500/20 border border-cyan-500/50 backdrop-blur-sm">
                <span className="flex items-center gap-2 text-sm font-medium text-cyan-300">
                  <Sparkles className="w-4 h-4" />
                  AI-Powered Fact Checking
                </span>
              </div>
            </motion.div>

            {/* Main Heading */}
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-heading font-bold mb-6 leading-tight bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent" data-testid="text-hero-title">
              Verify Truth.
              <br className="hidden md:block" />
              Fight Misinformation.
            </h1>

            {/* Subtitle */}
            <motion.p
              className="text-lg md:text-xl mb-12 text-muted-foreground max-w-3xl mx-auto leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              data-testid="text-hero-subtitle"
            >
              Use cutting-edge AI technology to analyze claims, rumors, and news with evidence-backed verification. Get YES/NO verdicts with trusted sources in seconds.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center flex-wrap"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <Button
                size="lg"
                className="text-base font-medium bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white border-0 px-8"
                asChild
                data-testid="button-start-fact-checking"
              >
                <Link href="/verify" className="flex items-center gap-2">
                  Start Fact-Checking
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-base font-medium border-2 border-cyan-500/50 hover:border-cyan-400/80 text-cyan-400 backdrop-blur-sm px-8"
                asChild
                data-testid="button-view-trending"
              >
                <Link href="/trending">
                  View Trending Claims
                </Link>
              </Button>
            </motion.div>
          </motion.div>

          {/* Scroll indicator */}
          <motion.div
            className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <div className="w-6 h-10 border-2 border-cyan-500/50 rounded-full flex items-center justify-center">
              <div className="w-1 h-2 bg-cyan-500 rounded-full" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-6 bg-gradient-to-b from-background/50 via-background to-background/50 relative">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4">Why TruthLine?</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Advanced AI analysis backed by trusted sources worldwide
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Shield,
                title: "Trusted Sources",
                description: "Backed by credible fact-checking agencies and news organizations worldwide",
              },
              {
                icon: Zap,
                title: "AI-Powered Analysis",
                description: "Advanced AI analyzes claims using real-time web search and evidence verification",
              },
              {
                icon: Globe,
                title: "Comprehensive Coverage",
                description: "Verify text claims, screenshots, and images with detailed evidence and citations",
              },
            ].map((feature, index) => (
              <motion.div
                key={index}
                className="p-8 rounded-xl bg-gradient-to-br from-slate-900/60 via-slate-800/40 to-slate-900/60 border border-cyan-500/20 backdrop-blur-xl hover:border-cyan-500/50 transition-all"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <feature.icon className="w-12 h-12 text-cyan-400 mb-4" />
                <h3 className="text-xl font-heading font-semibold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Claim Verification CTA Section */}
      <section className="py-20 px-6 bg-gradient-to-br from-background/50 via-blue-900/10 to-background/50 relative">
        <div className="max-w-4xl mx-auto">
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4">Ready to Verify?</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
              Go to our dedicated fact-checking tool to verify any claim with AI-powered analysis
            </p>
            <Link href="/verify">
              <Button size="lg" className="text-base font-medium bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white border-0 px-8">
                Open Fact-Checker
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Screenshot Section Preview */}
      <section className="py-20 px-6 bg-gradient-to-t from-background via-cyan-900/10 to-background relative">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4">Verify Screenshots Too</h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
              Upload screenshots of social media posts, news articles, or any image containing text claims for automated verification
            </p>
            <Link href="/screenshot">
              <Button size="lg" variant="outline" className="font-medium" data-testid="button-try-screenshot">
                Try Screenshot Checker
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 bg-gradient-to-r from-cyan-900/30 via-blue-900/30 to-purple-900/30 border-y border-cyan-500/20 relative">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-heading font-bold mb-6">Ready to Fight Misinformation?</h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Join thousands verifying claims daily with our AI-powered platform.
            </p>
            <Button
              size="lg"
              className="text-base font-medium bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white border-0"
              asChild
            >
              <a href="#verify">Get Started Today</a>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Floating Chat Button */}
      <FloatingChatButton onClick={() => setIsChatOpen(true)} />

      {/* AI Chat Panel */}
      <AIChatPanel isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
    </div>
  );
}
