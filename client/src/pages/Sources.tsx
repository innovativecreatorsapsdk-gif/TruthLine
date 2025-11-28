import { useState } from "react";
import { SourceCard } from "@/components/SourceCard";
import { FloatingChatButton } from "@/components/FloatingChatButton";
import { AIChatPanel } from "@/components/AIChatPanel";
import { BookOpen, Shield } from "lucide-react";
import { motion } from "framer-motion";

const trustedSources = [
  {
    name: "Snopes",
    description: "One of the oldest and most respected fact-checking websites, covering urban legends, misinformation, and viral claims.",
    url: "https://www.snopes.com",
    category: "Fact-Checking",
  },
  {
    name: "FactCheck.org",
    description: "A project of the Annenberg Public Policy Center monitoring factual accuracy of political claims in the U.S.",
    url: "https://www.factcheck.org",
    category: "Political Fact-Checking",
  },
  {
    name: "PolitiFact",
    description: "Pulitzer Prize-winning fact-checking website that rates the accuracy of claims by elected officials and others.",
    url: "https://www.politifact.com",
    category: "Political Fact-Checking",
  },
  {
    name: "Reuters Fact Check",
    description: "Global news organization's dedicated fact-checking service covering misinformation and false claims worldwide.",
    url: "https://www.reuters.com/fact-check",
    category: "News Fact-Checking",
  },
  {
    name: "AP Fact Check",
    description: "Associated Press' fact-checking initiative examining the veracity of claims in the news.",
    url: "https://apnews.com/ap-fact-check",
    category: "News Fact-Checking",
  },
  {
    name: "Full Fact",
    description: "UK's independent fact-checking charity working to fight bad information and improve public debate.",
    url: "https://fullfact.org",
    category: "Fact-Checking",
  },
  {
    name: "Africa Check",
    description: "Independent fact-checking organization promoting accuracy in public debate across Africa.",
    url: "https://africacheck.org",
    category: "Regional Fact-Checking",
  },
  {
    name: "Chequeado",
    description: "Argentina-based fact-checking organization fighting misinformation in Latin America.",
    url: "https://chequeado.com",
    category: "Regional Fact-Checking",
  },
  {
    name: "BBC Reality Check",
    description: "BBC's fact-checking and analysis team providing context behind news stories and claims.",
    url: "https://www.bbc.com/news/reality_check",
    category: "News Fact-Checking",
  },
  {
    name: "Science Feedback",
    description: "Network of scientists fact-checking claims about climate change, health, and scientific topics.",
    url: "https://sciencefeedback.co",
    category: "Scientific Fact-Checking",
  },
];

export default function Sources() {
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
              <Shield className="w-8 h-8 text-primary" />
            </div>
            <h1 className="text-4xl md:text-5xl font-heading font-bold" data-testid="text-page-title">
              Trusted Sources
            </h1>
          </div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Learn about the credible fact-checking organizations we reference and trust
          </p>
        </motion.div>

        {/* Sources Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16" data-testid="grid-sources">
          {trustedSources.map((source, index) => (
            <SourceCard key={source.name} {...source} index={index} />
          ))}
        </div>

        {/* Educational Section */}
        <motion.div
          className="max-w-4xl mx-auto bg-accent/30 rounded-lg p-8 md:p-12"
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center gap-3 mb-6">
            <BookOpen className="w-8 h-8 text-primary" />
            <h2 className="text-2xl md:text-3xl font-heading font-bold">
              Understanding Misinformation
            </h2>
          </div>
          
          <div className="space-y-6 text-foreground leading-relaxed">
            <div>
              <h3 className="font-heading font-semibold text-lg mb-2">What is Misinformation?</h3>
              <p className="text-muted-foreground">
                Misinformation refers to false or inaccurate information that is spread, regardless of intent to mislead. It can include honest mistakes, misunderstandings, or outdated information that continues to circulate.
              </p>
            </div>

            <div>
              <h3 className="font-heading font-semibold text-lg mb-2">Disinformation vs. Misinformation</h3>
              <p className="text-muted-foreground">
                While misinformation is unintentionally false, disinformation is deliberately created and spread with the intent to deceive. Both can be harmful, but disinformation is often more dangerous as it's strategically designed to manipulate.
              </p>
            </div>

            <div>
              <h3 className="font-heading font-semibold text-lg mb-2">How to Identify False Claims</h3>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                <li>Check the source - Is it from a credible news organization or fact-checker?</li>
                <li>Look for evidence - Are claims backed by data, research, or expert sources?</li>
                <li>Verify with multiple sources - Does the information appear across trusted outlets?</li>
                <li>Check the date - Is the information current or outdated?</li>
                <li>Be skeptical of sensational headlines - Clickbait often spreads misinformation</li>
              </ul>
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
