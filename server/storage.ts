import { db } from "./db";
import { desc } from "drizzle-orm";
import {
  ambassadorApplications,
  wholesaleInquiries,
  newsletterSignups,
  contactSubmissions,
  type InsertAmbassador,
  type AmbassadorApplication,
  type InsertWholesale,
  type WholesaleInquiry,
  type InsertNewsletter,
  type NewsletterSignup,
  type InsertContact,
  type ContactSubmission,
} from "@shared/schema";

export interface IStorage {
  createAmbassadorApplication(data: InsertAmbassador): Promise<AmbassadorApplication>;
  createWholesaleInquiry(data: InsertWholesale): Promise<WholesaleInquiry>;
  createNewsletterSignup(data: InsertNewsletter): Promise<NewsletterSignup>;
  createContactSubmission(data: InsertContact): Promise<ContactSubmission>;
  getAllAmbassadorApplications(): Promise<AmbassadorApplication[]>;
  getAllWholesaleInquiries(): Promise<WholesaleInquiry[]>;
  getAllNewsletterSignups(): Promise<NewsletterSignup[]>;
  getAllContactSubmissions(): Promise<ContactSubmission[]>;
}

export class DatabaseStorage implements IStorage {
  async createAmbassadorApplication(data: InsertAmbassador): Promise<AmbassadorApplication> {
    const [result] = await db.insert(ambassadorApplications).values(data).returning();
    return result;
  }

  async createWholesaleInquiry(data: InsertWholesale): Promise<WholesaleInquiry> {
    const [result] = await db.insert(wholesaleInquiries).values(data).returning();
    return result;
  }

  async createNewsletterSignup(data: InsertNewsletter): Promise<NewsletterSignup> {
    const [result] = await db.insert(newsletterSignups).values(data).returning();
    return result;
  }

  async createContactSubmission(data: InsertContact): Promise<ContactSubmission> {
    const [result] = await db.insert(contactSubmissions).values(data).returning();
    return result;
  }

  async getAllAmbassadorApplications(): Promise<AmbassadorApplication[]> {
    return db.select().from(ambassadorApplications).orderBy(desc(ambassadorApplications.createdAt));
  }

  async getAllWholesaleInquiries(): Promise<WholesaleInquiry[]> {
    return db.select().from(wholesaleInquiries).orderBy(desc(wholesaleInquiries.createdAt));
  }

  async getAllNewsletterSignups(): Promise<NewsletterSignup[]> {
    return db.select().from(newsletterSignups).orderBy(desc(newsletterSignups.createdAt));
  }

  async getAllContactSubmissions(): Promise<ContactSubmission[]> {
    return db.select().from(contactSubmissions).orderBy(desc(contactSubmissions.createdAt));
  }
}

export const storage = new DatabaseStorage();
