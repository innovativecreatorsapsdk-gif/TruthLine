import type { Express } from "express";
import { createServer, type Server } from "http";
import multer from "multer";
import { ZodError } from "zod";
import { storage } from "./storage";
import { verifyClaimWithPerplexity, chatWithPerplexity, verifyScreenshot } from "./ai";
import { analyzeForDeepfake } from "./deepfake";
import { verifyClaimSchema, chatRequestSchema, insertContactSubmissionSchema } from "@shared/schema";
import type { InsertFactCheck, InsertChatMessage, InsertDeepfakeAnalysis } from "@shared/schema";

// Configure multer for file uploads (memory storage)
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB limit
  },
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith("image/")) {
      cb(null, true);
    } else {
      cb(new Error("Only image files are allowed"));
    }
  },
});

// Configure multer for deepfake analysis (allows images and videos)
const deepfakeUpload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 50 * 1024 * 1024, // 50MB limit for videos
  },
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith("image/") || file.mimetype.startsWith("video/")) {
      cb(null, true);
    } else {
      cb(new Error("Only image and video files are allowed"));
    }
  },
});

export async function registerRoutes(app: Express): Promise<Server> {
  /**
   * POST /api/fact-check
   * Verify a text claim using AI
   */
  app.post("/api/fact-check", async (req, res) => {
    try {
      const { claim } = verifyClaimSchema.parse(req.body);

      // Verify claim using Perplexity AI
      const result = await verifyClaimWithPerplexity(claim);
      
      console.log("Fact-check result from AI:", {
        verdict: result.verdict,
        verdictType: typeof result.verdict,
        confidence: result.confidence,
        summary: result.summary.substring(0, 100),
      });

      // Store fact-check in database
      const factCheck: InsertFactCheck = {
        claim,
        verdict: result.verdict,
        confidence: result.confidence,
        summary: result.summary,
        evidence: result.evidence,
        sources: result.sources,
        analysisType: "text",
        imageUrl: null,
      };

      const saved = await storage.createFactCheck(factCheck);
      
      console.log("Saved fact-check to database:", {
        id: saved.id,
        verdict: saved.verdict,
        verdictType: typeof saved.verdict,
        confidence: saved.confidence,
      });
      
      res.json(saved);
    } catch (error) {
      console.error("Fact-check error:", error);
      
      if (error instanceof ZodError) {
        return res.status(400).json({ 
          error: "Invalid input", 
          details: error.errors.map(e => `${e.path.join('.')}: ${e.message}`).join(', ')
        });
      }
      
      res.status(500).json({ 
        error: "Failed to verify claim", 
        details: error instanceof Error ? error.message : "Unknown error" 
      });
    }
  });

  /**
   * POST /api/screenshot
   * Verify claims in a screenshot using OCR + AI
   */
  app.post("/api/screenshot", upload.single("image"), async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ error: "No image file provided" });
      }

      // Convert buffer to base64
      const base64Image = req.file.buffer.toString("base64");

      // Extract text and verify using AI
      const result = await verifyScreenshot(base64Image);

      // Store fact-check in database
      const factCheck: InsertFactCheck = {
        claim: result.extractedText,
        verdict: result.verdict,
        confidence: result.confidence,
        summary: result.summary,
        evidence: result.evidence,
        sources: result.sources,
        analysisType: "screenshot",
        imageUrl: null, // Could store in cloud storage in production
      };

      const saved = await storage.createFactCheck(factCheck);
      res.json(saved);
    } catch (error) {
      console.error("Screenshot verification error:", error);
      res.status(500).json({ 
        error: "Failed to verify screenshot", 
        details: error instanceof Error ? error.message : "Unknown error" 
      });
    }
  });

  /**
   * POST /api/chat
   * Chat with AI fact-checking assistant
   */
  app.post("/api/chat", async (req, res) => {
    try {
      const { message, sessionId } = chatRequestSchema.parse(req.body);

      // Save user message
      const userMessage: InsertChatMessage = {
        sessionId: sessionId || "default",
        role: "user",
        content: message,
      };
      await storage.createChatMessage(userMessage);

      // Get AI response
      const aiResponse = await chatWithPerplexity(message);

      // Save AI message
      const assistantMessage: InsertChatMessage = {
        sessionId: sessionId || "default",
        role: "assistant",
        content: aiResponse,
      };
      await storage.createChatMessage(assistantMessage);

      res.json({ response: aiResponse });
    } catch (error) {
      console.error("Chat error:", error);
      
      if (error instanceof ZodError) {
        return res.status(400).json({ 
          error: "Invalid input", 
          details: error.errors.map(e => `${e.path.join('.')}: ${e.message}`).join(', ')
        });
      }
      
      res.status(500).json({ 
        error: "Failed to process chat message", 
        details: error instanceof Error ? error.message : "Unknown error" 
      });
    }
  });

  /**
   * GET /api/fact-check/:id
   * Get a specific fact-check by ID
   */
  app.get("/api/fact-check/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const factCheck = await storage.getFactCheckById(id);
      
      if (!factCheck) {
        return res.status(404).json({ error: "Fact-check not found" });
      }
      
      res.json(factCheck);
    } catch (error) {
      console.error("Get fact-check error:", error);
      res.status(500).json({ 
        error: "Failed to fetch fact-check", 
        details: error instanceof Error ? error.message : "Unknown error" 
      });
    }
  });

  /**
   * GET /api/trending
   * Get recent fact-checks
   */
  app.get("/api/trending", async (req, res) => {
    try {
      const trending = await storage.getTrendingFactChecks(20);
      res.json(trending);
    } catch (error) {
      console.error("Trending error:", error);
      res.status(500).json({ 
        error: "Failed to fetch trending claims", 
        details: error instanceof Error ? error.message : "Unknown error" 
      });
    }
  });

  /**
   * POST /api/contact
   * Submit contact form
   */
  app.post("/api/contact", async (req, res) => {
    try {
      const contactData = insertContactSubmissionSchema.parse(req.body);
      
      // Save to database
      const submission = await storage.createContactSubmission(contactData);
      
      // TODO: Implement email notification to innovativecreators.apsdk@gmail.com
      // This would require setting up email service credentials
      
      res.json(submission);
    } catch (error) {
      console.error("Contact submission error:", error);
      
      if (error instanceof ZodError) {
        return res.status(400).json({ 
          error: "Invalid input", 
          details: error.errors.map(e => `${e.path.join('.')}: ${e.message}`).join(', ')
        });
      }
      
      res.status(500).json({ 
        error: "Failed to submit contact form", 
        details: error instanceof Error ? error.message : "Unknown error" 
      });
    }
  });

  /**
   * POST /api/deepfake-scan
   * Analyze media for deepfake manipulation indicators
   */
  app.post("/api/deepfake-scan", deepfakeUpload.single("media"), async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ error: "No media file provided" });
      }

      // Determine file type
      const fileType = req.file.mimetype.startsWith("video/") ? "video" : "image";
      
      // Convert buffer to base64
      const base64Image = req.file.buffer.toString("base64");

      // Analyze for deepfake indicators
      const analysisResult = await analyzeForDeepfake(base64Image, fileType);

      // Store analysis in database
      const analysis: InsertDeepfakeAnalysis = {
        fileName: req.file.originalname,
        fileType,
        manipulationScore: analysisResult.manipulationScore,
        verdict: analysisResult.verdict,
        contentType: analysisResult.contentType,
        riskLevel: analysisResult.riskLevel,
        confidence: analysisResult.confidence,
        noiseAnalysis: analysisResult.noiseAnalysis,
        frameconsistency: analysisResult.frameconsistency,
        lightShadow: analysisResult.lightShadow,
        facialLandmarks: analysisResult.facialLandmarks,
        audioLipSync: analysisResult.audioLipSync,
        compressionFingerprint: analysisResult.compressionFingerprint,
        summary: analysisResult.summary,
      };

      const saved = await storage.createDeepfakeAnalysis(analysis);
      res.json(saved);
    } catch (error) {
      console.error("Deepfake analysis error:", error);
      res.status(500).json({
        error: "Failed to analyze media for deepfake indicators",
        details: error instanceof Error ? error.message : "Unknown error",
      });
    }
  });

  /**
   * GET /api/deepfake-scan/:id
   * Get a specific deepfake analysis result
   */
  app.get("/api/deepfake-scan/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const analysis = await storage.getDeepfakeAnalysisById(id);

      if (!analysis) {
        return res.status(404).json({ error: "Analysis not found" });
      }

      res.json(analysis);
    } catch (error) {
      console.error("Get deepfake analysis error:", error);
      res.status(500).json({
        error: "Failed to fetch deepfake analysis",
        details: error instanceof Error ? error.message : "Unknown error",
      });
    }
  });

  /**
   * GET /api/deepfake-scan
   * Get recent deepfake analyses
   */
  app.get("/api/deepfake-scan", async (req, res) => {
    try {
      const analyses = await storage.getRecentDeepfakeAnalyses(20);
      res.json(analyses);
    } catch (error) {
      console.error("Get deepfake analyses error:", error);
      res.status(500).json({
        error: "Failed to fetch deepfake analyses",
        details: error instanceof Error ? error.message : "Unknown error",
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
