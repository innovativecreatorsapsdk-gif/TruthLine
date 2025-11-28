import { db } from "./db";
import { factChecks, contactSubmissions, chatMessages, deepfakeAnalysis } from "@shared/schema";
import type { InsertFactCheck, InsertContactSubmission, InsertChatMessage, FactCheck, ContactSubmission, ChatMessage, InsertDeepfakeAnalysis, DeepfakeAnalysisResult } from "@shared/schema";
import { desc, eq } from "drizzle-orm";

export interface IStorage {
  // Fact checks
  createFactCheck(factCheck: InsertFactCheck): Promise<FactCheck>;
  getTrendingFactChecks(limit?: number): Promise<FactCheck[]>;
  getFactCheckById(id: string): Promise<FactCheck | null>;
  
  // Contact submissions
  createContactSubmission(submission: InsertContactSubmission): Promise<ContactSubmission>;
  
  // Chat messages
  createChatMessage(message: InsertChatMessage): Promise<ChatMessage>;
  getChatHistory(sessionId: string, limit?: number): Promise<ChatMessage[]>;
  
  // Deepfake analysis
  createDeepfakeAnalysis(analysis: InsertDeepfakeAnalysis): Promise<DeepfakeAnalysisResult>;
  getDeepfakeAnalysisById(id: string): Promise<DeepfakeAnalysisResult | null>;
  getRecentDeepfakeAnalyses(limit?: number): Promise<DeepfakeAnalysisResult[]>;
}

export class DatabaseStorage implements IStorage {
  async createFactCheck(factCheck: InsertFactCheck): Promise<FactCheck> {
    const [created] = await db.insert(factChecks).values(factCheck).returning();
    return created;
  }

  async getTrendingFactChecks(limit: number = 20): Promise<FactCheck[]> {
    return db
      .select()
      .from(factChecks)
      .orderBy(desc(factChecks.createdAt))
      .limit(limit);
  }

  async getFactCheckById(id: string): Promise<FactCheck | null> {
    const result = await db
      .select()
      .from(factChecks)
      .where(eq(factChecks.id, id))
      .limit(1);
    return result[0] || null;
  }

  async createContactSubmission(submission: InsertContactSubmission): Promise<ContactSubmission> {
    const [created] = await db.insert(contactSubmissions).values(submission).returning();
    return created;
  }

  async createChatMessage(message: InsertChatMessage): Promise<ChatMessage> {
    const [created] = await db.insert(chatMessages).values(message).returning();
    return created;
  }

  async getChatHistory(sessionId: string, limit: number = 50): Promise<ChatMessage[]> {
    return db
      .select()
      .from(chatMessages)
      .where(eq(chatMessages.sessionId, sessionId))
      .orderBy(chatMessages.createdAt)
      .limit(limit);
  }

  async createDeepfakeAnalysis(analysis: InsertDeepfakeAnalysis): Promise<DeepfakeAnalysisResult> {
    const [created] = await db.insert(deepfakeAnalysis).values(analysis).returning();
    return created;
  }

  async getDeepfakeAnalysisById(id: string): Promise<DeepfakeAnalysisResult | null> {
    const result = await db
      .select()
      .from(deepfakeAnalysis)
      .where(eq(deepfakeAnalysis.id, id))
      .limit(1);
    return result[0] || null;
  }

  async getRecentDeepfakeAnalyses(limit: number = 20): Promise<DeepfakeAnalysisResult[]> {
    return db
      .select()
      .from(deepfakeAnalysis)
      .orderBy(desc(deepfakeAnalysis.createdAt))
      .limit(limit);
  }
}

export const storage = new DatabaseStorage();
