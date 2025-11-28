import { useState } from "react";
import { ContactForm } from "@/components/ContactForm";
import { FloatingChatButton } from "@/components/FloatingChatButton";
import { AIChatPanel } from "@/components/AIChatPanel";
import { Target, Eye, Heart } from "lucide-react";
import { motion } from "framer-motion";

export default function About() {
  const [isChatOpen, setIsChatOpen] = useState(false);

  return (
    <div className="min-h-screen pt-32 pb-20 px-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
        >
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-6" data-testid="text-page-title">
            About TruthLine
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Empowering people to verify truth and fight misinformation with AI-powered fact-checking
          </p>
        </motion.div>

        {/* Mission Section */}
        <motion.section
          className="mb-16"
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
        >
          <div className="bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-700 text-primary-foreground rounded-lg p-8 md:p-12">
            <div className="flex items-center gap-3 mb-6">
              <Target className="w-8 h-8" />
              <h2 className="text-2xl md:text-3xl font-heading font-bold">Our Mission</h2>
            </div>
            <p className="text-lg leading-relaxed opacity-95">
              In an age of information overload, distinguishing truth from fiction has never been more critical. TruthLine was created to democratize access to fact-checking tools, providing everyone with the ability to verify claims using advanced AI technology and trusted sources.
            </p>
          </div>
        </motion.section>

        {/* Values */}
        <motion.section
          className="mb-16"
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
        >
          <h2 className="text-2xl md:text-3xl font-heading font-bold mb-8 text-center">
            Our Values
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-card border border-card-border rounded-lg p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-primary/10 rounded-full">
                  <Eye className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-heading font-semibold">Transparency</h3>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                We show our sources, explain our methodology, and make our fact-checking process visible to build trust and credibility.
              </p>
            </div>

            <div className="bg-card border border-card-border rounded-lg p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-primary/10 rounded-full">
                  <Heart className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-heading font-semibold">Integrity</h3>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                Our AI is trained to provide unbiased analysis based on evidence from credible sources, not opinions or political leanings.
              </p>
            </div>
          </div>
        </motion.section>

        {/* How It Works */}
        <motion.section
          className="mb-16"
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
        >
          <h2 className="text-2xl md:text-3xl font-heading font-bold mb-8 text-center">
            How It Works
          </h2>
          <div className="space-y-6">
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-10 h-10 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold">
                1
              </div>
              <div>
                <h3 className="font-heading font-semibold text-lg mb-2">Submit a Claim</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Enter any text claim or upload a screenshot containing information you want to verify.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0 w-10 h-10 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold">
                2
              </div>
              <div>
                <h3 className="font-heading font-semibold text-lg mb-2">AI Analysis</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Our AI searches the web using Perplexity's real-time search capabilities and analyzes the claim against trusted sources.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0 w-10 h-10 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold">
                3
              </div>
              <div>
                <h3 className="font-heading font-semibold text-lg mb-2">Get Results</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Receive a detailed verdict with evidence, sources, and a confidence score to help you make informed decisions.
                </p>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Contact Form */}
        <motion.section
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
        >
          <div className="text-center mb-8">
            <h2 className="text-2xl md:text-3xl font-heading font-bold mb-4">
              Contact Us
            </h2>
            <p className="text-muted-foreground">
              Have questions, suggestions, or feedback? We'd love to hear from you.
            </p>
          </div>
          <ContactForm />
        </motion.section>
      </div>

      {/* Floating Chat Button */}
      <FloatingChatButton onClick={() => setIsChatOpen(true)} />
      
      {/* AI Chat Panel */}
      <AIChatPanel isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
    </div>
  );
}
