import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import {
  insertAmbassadorSchema,
  insertWholesaleSchema,
  insertNewsletterSchema,
  insertContactSchema,
} from "@shared/schema";
import { fromError } from "zod-validation-error";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  app.post("/api/ambassador", async (req, res) => {
    const parsed = insertAmbassadorSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ message: fromError(parsed.error).toString() });
    }
    const result = await storage.createAmbassadorApplication(parsed.data);
    res.status(201).json(result);
  });

  app.post("/api/wholesale", async (req, res) => {
    const parsed = insertWholesaleSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ message: fromError(parsed.error).toString() });
    }
    const result = await storage.createWholesaleInquiry(parsed.data);
    res.status(201).json(result);
  });

  app.post("/api/newsletter", async (req, res) => {
    const parsed = insertNewsletterSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ message: fromError(parsed.error).toString() });
    }
    try {
      const result = await storage.createNewsletterSignup(parsed.data);
      res.status(201).json(result);
    } catch (err: any) {
      if (err.code === "23505") {
        return res.status(409).json({ message: "This email is already subscribed." });
      }
      throw err;
    }
  });

  app.post("/api/contact", async (req, res) => {
    const parsed = insertContactSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ message: fromError(parsed.error).toString() });
    }
    const result = await storage.createContactSubmission(parsed.data);
    res.status(201).json(result);
  });

  return httpServer;
}
