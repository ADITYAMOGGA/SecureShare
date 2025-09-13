import { type User, type InsertUser, type FileShare, type InsertFileShare } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // User methods
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // File share methods
  createFileShare(fileShare: InsertFileShare): Promise<FileShare>;
  getFileShareByCode(shareCode: string): Promise<FileShare | undefined>;
  deleteFileShare(id: string): Promise<void>;
  getExpiredFileShares(): Promise<FileShare[]>;
  deleteExpiredFileShares(): Promise<void>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private fileShares: Map<string, FileShare>;

  constructor() {
    this.users = new Map();
    this.fileShares = new Map();
  }

  // User methods
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  // File share methods
  async createFileShare(insertFileShare: InsertFileShare): Promise<FileShare> {
    const id = randomUUID();
    const fileShare: FileShare = {
      ...insertFileShare,
      id,
      createdAt: new Date(),
      isMultipleFiles: insertFileShare.isMultipleFiles ?? false,
      fileCount: insertFileShare.fileCount ?? 1,
      passwordHash: insertFileShare.passwordHash ?? null,
    };
    this.fileShares.set(id, fileShare);
    return fileShare;
  }

  async getFileShareByCode(shareCode: string): Promise<FileShare | undefined> {
    return Array.from(this.fileShares.values()).find(
      (share) => share.shareCode === shareCode,
    );
  }

  async deleteFileShare(id: string): Promise<void> {
    this.fileShares.delete(id);
  }

  async getExpiredFileShares(): Promise<FileShare[]> {
    const now = new Date();
    return Array.from(this.fileShares.values()).filter(
      (share) => share.expiresAt < now,
    );
  }

  async deleteExpiredFileShares(): Promise<void> {
    const expiredShares = await this.getExpiredFileShares();
    for (const share of expiredShares) {
      this.fileShares.delete(share.id);
    }
  }
}

export const storage = new MemStorage();
