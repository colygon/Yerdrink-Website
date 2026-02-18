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
import { sendNotificationEmail } from "./email";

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
    sendNotificationEmail(
      "New Ambassador Application",
      `New ambassador application from ${parsed.data.fullName} (${parsed.data.email}).\n\nCity: ${parsed.data.city}\nInstagram: ${parsed.data.instagram}\nTikTok: ${parsed.data.tiktok || "N/A"}\nReason: ${parsed.data.reason}`
    );
    res.status(201).json(result);
  });

  app.post("/api/wholesale", async (req, res) => {
    const parsed = insertWholesaleSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ message: fromError(parsed.error).toString() });
    }
    const result = await storage.createWholesaleInquiry(parsed.data);
    sendNotificationEmail(
      "New Wholesale Inquiry",
      `New wholesale inquiry from ${parsed.data.businessName}.\n\nContact: ${parsed.data.contactName} (${parsed.data.email})\nPhone: ${parsed.data.phone || "N/A"}\nBusiness Type: ${parsed.data.businessType || "N/A"}\nLocation: ${parsed.data.location || "N/A"}\nMessage: ${parsed.data.message || "N/A"}`
    );
    res.status(201).json(result);
  });

  app.post("/api/newsletter", async (req, res) => {
    const parsed = insertNewsletterSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ message: fromError(parsed.error).toString() });
    }
    try {
      const result = await storage.createNewsletterSignup(parsed.data);
      sendNotificationEmail(
        "New Newsletter Signup",
        `New newsletter subscriber: ${parsed.data.email}`
      );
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
    sendNotificationEmail(
      "New Contact Submission",
      `New contact from ${parsed.data.name} (${parsed.data.email}).\n\nSubject: ${parsed.data.subject}\nMessage: ${parsed.data.message}`
    );
    res.status(201).json(result);
  });

  app.get("/api/admin/ambassadors", async (_req, res) => {
    const results = await storage.getAllAmbassadorApplications();
    res.json(results);
  });

  app.get("/api/admin/wholesale", async (_req, res) => {
    const results = await storage.getAllWholesaleInquiries();
    res.json(results);
  });

  app.get("/api/admin/newsletter", async (_req, res) => {
    const results = await storage.getAllNewsletterSignups();
    res.json(results);
  });

  app.get("/api/admin/contacts", async (_req, res) => {
    const results = await storage.getAllContactSubmissions();
    res.json(results);
  });

  return httpServer;
}
