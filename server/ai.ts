import OpenAI from "openai";
import Tesseract from "tesseract.js";

// Lazy initialize OpenAI client
// the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user
let openai: OpenAI | null = null;

function getOpenAIClient(): OpenAI {
  if (!process.env.OPENAI_API_KEY) {
    throw new Error("OPENAI_API_KEY environment variable is required. Please configure it in your secrets.");
  }
  if (!openai) {
    openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  }
  return openai;
}

interface PerplexityMessage {
  role: "system" | "user" | "assistant";
  content: string;
}

interface PerplexityResponse {
  id: string;
  model: string;
  choices: Array<{
    message: {
      role: string;
      content: string;
    };
    finish_reason: string;
  }>;
  citations?: string[];
}

interface FactCheckResult {
  verdict: "true" | "false" | "misleading" | "unverified";
  confidence: number;
  summary: string;
  evidence: string[];
  sources: Array<{ title: string; url: string }>;
}

/**
 * Call Perplexity API for web-search powered fact-checking
 */
async function callPerplexity(messages: PerplexityMessage[]): Promise<PerplexityResponse> {
  if (!process.env.PERPLEXITY_API_KEY) {
    throw new Error("PERPLEXITY_API_KEY environment variable is required. Please configure it in your secrets.");
  }
  
  const response = await fetch("https://api.perplexity.ai/chat/completions", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${process.env.PERPLEXITY_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: "sonar",
      messages,
      temperature: 0.2,
      return_related_questions: false,
      search_recency_filter: "month",
      stream: false,
      max_tokens: 2048,
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    console.error("Perplexity API error response:", errorText);
    throw new Error(`Perplexity API error: ${response.statusText} - ${errorText}`);
  }

  const data = await response.json();
  return data;
}

/**
 * Verify a text claim using Perplexity's web search
 */
export async function verifyClaimWithPerplexity(claim: string): Promise<FactCheckResult> {
  const messages: PerplexityMessage[] = [
    {
      role: "system",
      content: `You are a professional fact-checker. Analyze claims objectively using credible sources. 
Respond in JSON format with:
{
  "verdict": "true" | "false" | "misleading" | "unverified",
  "confidence": 0-100,
  "summary": "brief explanation of the verdict",
  "evidence": ["key evidence point 1", "key evidence point 2"],
  "sources": [{"title": "source name", "url": "source url"}]
}`,
    },
    {
      role: "user",
      content: `Fact-check this claim and provide evidence from credible sources:\n\n"${claim}"`,
    },
  ];

  try {
    const response = await callPerplexity(messages);
    const content = response.choices[0].message.content;
    
    // Extract JSON from the response (it might be wrapped in markdown code blocks)
    const jsonMatch = content.match(/\{[\s\S]*\}/);
    const jsonStr = jsonMatch ? jsonMatch[0] : content;
    const result = JSON.parse(jsonStr);
    
    // Normalize verdict: convert boolean to string and ensure lowercase
    let verdict = result.verdict;
    if (typeof verdict === "boolean") {
      verdict = verdict ? "true" : "false";
    }
    if (typeof verdict === "string") {
      verdict = verdict.toLowerCase().trim();
    }
    
    // Validate verdict is one of the expected values
    if (!["true", "false", "misleading", "unverified"].includes(verdict)) {
      verdict = "unverified";
    }
    
    // Validate and normalize confidence
    let confidence = Math.max(0, Math.min(100, parseInt(result.confidence) || 0));
    if (isNaN(confidence)) {
      confidence = 0;
    }
    
    // Ensure evidence is an array
    const evidence = Array.isArray(result.evidence) ? result.evidence : [];
    
    // Ensure sources is an array
    let sources = Array.isArray(result.sources) ? result.sources : [];
    
    // Add citations from Perplexity response if available
    if (response.citations && response.citations.length > 0 && sources.length === 0) {
      sources = response.citations.map((url: string, index: number) => ({
        title: `Source ${index + 1}`,
        url,
      }));
    }
    
    const normalizedResult: FactCheckResult = {
      verdict: verdict as "true" | "false" | "misleading" | "unverified",
      confidence,
      summary: result.summary || "Unable to generate summary",
      evidence,
      sources,
    };
    
    return normalizedResult;
  } catch (error) {
    console.error("Failed to verify claim with Perplexity:", error);
    // Fallback response - returns unverified status so user knows the check couldn't be completed
    return {
      verdict: "unverified",
      confidence: 0,
      summary: "We are currently unable to verify this claim. Please try again in a moment. This could be due to API availability or connectivity issues.",
      evidence: [],
      sources: [
        { title: "FactCheck.org", url: "https://www.factcheck.org" },
        { title: "Snopes.com", url: "https://www.snopes.com" },
        { title: "PolitiFact", url: "https://www.politifact.com" },
      ],
    };
  }
}

/**
 * Chat with Perplexity AI for fact-checking assistance
 */
export async function chatWithPerplexity(userMessage: string): Promise<string> {
  const messages: PerplexityMessage[] = [
    {
      role: "system",
      content: `You are the TruthLine AI Fact-Check Assistant. Your purpose is to help users verify claims and understand misinformation.
You should:
- Help users analyze and fact-check claims about current events, politics, science, health, and other topics
- Explain how to identify reliable sources vs misinformation
- Discuss the verdict categories: TRUE, FALSE, MISLEADING, and UNVERIFIED
- Provide context and evidence when available
- Encourage critical thinking and verification of information
- Answer questions about TruthLine's fact-checking methodology

Always be helpful, accurate, and cite credible sources when possible. Focus on helping users understand the truth about claims.`,
    },
    {
      role: "user",
      content: userMessage,
    },
  ];

  try {
    const response = await callPerplexity(messages);
    return response.choices[0].message.content;
  } catch (error) {
    console.error("Failed to chat with Perplexity:", error);
    // Fallback response
    return "I'm currently experiencing connectivity issues and cannot provide a detailed response. Please try again in a moment. In the meantime, you can try verifying a text claim or uploading a screenshot directly in TruthLine.";
  }
}

/**
 * Extract text from an image using Tesseract OCR
 * This uses local optical character recognition without API quota limits
 */
export async function extractTextFromImage(base64Image: string): Promise<string> {
  try {
    // Convert base64 to buffer and then to data URL format that Tesseract expects
    const imageData = `data:image/jpeg;base64,${base64Image}`;
    
    console.log("Starting OCR text extraction from image...");
    
    // Use Tesseract to extract text from the image
    const result = await Tesseract.recognize(imageData, "eng", {
      logger: (m) => {
        // Only log progress at key milestones
        if (m.status === "recognizing text") {
          console.log(`OCR Progress: ${(m.progress * 100).toFixed(0)}%`);
        }
      },
    });
    
    const extractedText = result.data.text.trim();
    
    // Validate that we got meaningful content
    if (extractedText.length < 5) {
      throw new Error("No readable text found in the screenshot. Please ensure the image contains clear, readable text with a factual claim.");
    }
    
    // Clean up the extracted text: remove extra whitespace and line breaks
    const cleanedText = extractedText
      .split('\n')
      .map(line => line.trim())
      .filter(line => line.length > 0)
      .join(' ');
    
    console.log("OCR extraction complete. Extracted text:", cleanedText.substring(0, 100) + "...");
    
    return cleanedText;
  } catch (error) {
    console.error("Failed to extract text from image with OCR:", error);
    throw new Error("Failed to extract text from image. Please ensure the image contains readable text.");
  }
}

/**
 * Verify a screenshot by extracting text and fact-checking it
 */
export async function verifyScreenshot(base64Image: string): Promise<FactCheckResult & { extractedText: string }> {
  // Extract text from image
  const extractedText = await extractTextFromImage(base64Image);
  
  // Fact-check the extracted text
  const factCheckResult = await verifyClaimWithPerplexity(extractedText);
  
  return {
    ...factCheckResult,
    extractedText,
  };
}
