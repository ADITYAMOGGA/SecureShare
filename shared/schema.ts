import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, boolean, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const fileShares = pgTable("file_shares", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  shareCode: varchar("share_code", { length: 5 }).notNull().unique(),
  fileName: text("file_name").notNull(),
  originalFileName: text("original_file_name").notNull(),
  fileSize: integer("file_size").notNull(),
  mimeType: text("mime_type").notNull(),
  filePath: text("file_path").notNull(),
  isMultipleFiles: boolean("is_multiple_files").default(false),
  fileCount: integer("file_count").default(1),
  passwordHash: text("password_hash"),
  expiresAt: timestamp("expires_at").notNull(),
  createdAt: timestamp("created_at").default(sql`now()`).notNull(),
});

export const insertFileShareSchema = createInsertSchema(fileShares).pick({
  shareCode: true,
  fileName: true,
  originalFileName: true,
  fileSize: true,
  mimeType: true,
  filePath: true,
  isMultipleFiles: true,
  fileCount: true,
  passwordHash: true,
  expiresAt: true,
});

export type InsertFileShare = z.infer<typeof insertFileShareSchema>;
export type FileShare = typeof fileShares.$inferSelect;

// Keep existing user schema for compatibility
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;