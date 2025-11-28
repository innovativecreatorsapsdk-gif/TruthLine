import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, integer, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Fact checks table - stores all claim verifications
export const factChecks = pgTable("fact_checks", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  claim: text("claim").notNull(),
  verdict: varchar("verdict", { length: 50 }).notNull(), // "true", "false", "misleading", "unverified"
  confidence: integer("confidence").notNull(), // 0-100
  summary: text("summary").notNull(),
  evidence: jsonb("evidence").$type<string[]>().default([]), // Array of evidence points
  sources: jsonb("sources").$type<{ title: string; url: string }[]>().default([]), // Citation sources
  analysisType: varchar("analysis_type", { length: 50 }).notNull(), // "text" or "screenshot"
  imageUrl: text("image_url"), // For screenshot fact-checks
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Contact submissions table
export const contactSubmissions = pgTable("contact_submissions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  email: text("email").notNull(),
  message: text("message").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Chat messages table - for persistent chat history
export const chatMessages = pgTable("chat_messages", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  sessionId: varchar("session_id", { length: 255 }).notNull(),
  role: varchar("role", { length: 20 }).notNull(), // "user" or "assistant"
  content: text("content").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Deepfake analysis results table
export const deepfakeAnalysis = pgTable("deepfake_analysis", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  fileName: text("file_name").notNull(),
  fileType: varchar("file_type", { length: 20 }).notNull(), // "image" or "video"
  manipulationScore: integer("manipulation_score").notNull(), // 0-100
  verdict: varchar("verdict", { length: 50 }).notNull(), // "authentic", "likely_manipulated", "likely_deepfake"
  contentType: varchar("content_type", { length: 50 }).notNull().default("raw_authentic"), // "raw_authentic", "lightly_edited", "heavily_edited", "ai_enhanced", "ai_generated", "deepfake"
  riskLevel: varchar("risk_level", { length: 20 }).notNull().default("low"), // "low", "medium", "high", "critical"
  confidence: integer("confidence").default(50), // Confidence level 0-100
  noiseAnalysis: jsonb("noise_analysis").$type<{ score: number; details: string }>(),
  frameconsistency: jsonb("frame_consistency").$type<{ score: number; details: string }>(),
  lightShadow: jsonb("light_shadow").$type<{ score: number; details: string }>(),
  facialLandmarks: jsonb("facial_landmarks").$type<{ score: number; details: string }>(),
  audioLipSync: jsonb("audio_lip_sync").$type<{ score: number; details: string }>(),
  compressionFingerprint: jsonb("compression_fingerprint").$type<{ score: number; details: string }>(),
  summary: text("summary").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Zod schemas for validation
export const insertFactCheckSchema = createInsertSchema(factChecks).omit({
  id: true,
  createdAt: true,
});

export const insertContactSubmissionSchema = createInsertSchema(contactSubmissions).omit({
  id: true,
  createdAt: true,
}).extend({
  email: z.string().email("Invalid email address"),
});

export const insertChatMessageSchema = createInsertSchema(chatMessages).omit({
  id: true,
  createdAt: true,
});

// Request schemas for API endpoints
export const verifyClaimSchema = z.object({
  claim: z.string().min(10, "Claim must be at least 10 characters"),
});

export const chatRequestSchema = z.object({
  message: z.string().min(1, "Message cannot be empty"),
  sessionId: z.string().optional(),
});

// Deepfake analysis schema
export const insertDeepfakeAnalysisSchema = createInsertSchema(deepfakeAnalysis).omit({
  id: true,
  createdAt: true,
});

// TypeScript types
export type FactCheck = typeof factChecks.$inferSelect;
export type InsertFactCheck = z.infer<typeof insertFactCheckSchema>;
export type ContactSubmission = typeof contactSubmissions.$inferSelect;
export type InsertContactSubmission = z.infer<typeof insertContactSubmissionSchema>;
export type ChatMessage = typeof chatMessages.$inferSelect;
export type InsertChatMessage = z.infer<typeof insertChatMessageSchema>;
export type DeepfakeAnalysisResult = typeof deepfakeAnalysis.$inferSelect;
export type InsertDeepfakeAnalysis = z.infer<typeof insertDeepfakeAnalysisSchema>;
export type VerifyClaimRequest = z.infer<typeof verifyClaimSchema>;
export type ChatRequest = z.infer<typeof chatRequestSchema>;
export type ContentType = "raw_authentic" | "lightly_edited" | "heavily_edited" | "ai_enhanced" | "ai_generated" | "deepfake";
export type RiskLevel = "low" | "medium" | "high" | "critical";
