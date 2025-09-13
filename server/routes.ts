import type { Express } from "express";
import { createServer, type Server } from "http";
import multer from "multer";
import { promises as fs, createWriteStream, createReadStream } from "fs";
import path from "path";
import archiver from "archiver";
import bcrypt from "bcryptjs";
import mime from "mime-types";
import { randomBytes } from "crypto";
import { storage } from "./storage";
import { insertFileShareSchema } from "@shared/schema";

// Configure multer for file uploads
const upload = multer({
  dest: "uploads/",
  limits: {
    fileSize: 100 * 1024 * 1024, // 100MB limit per file
    files: 50 // Maximum 50 files
  }
});

// Ensure uploads directory exists
const uploadsDir = path.join(process.cwd(), "uploads");
fs.mkdir(uploadsDir, { recursive: true }).catch(console.error);

// Generate unique 5-digit share code
function generateShareCode(): string {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let result = "";
  for (let i = 0; i < 5; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

// Create ZIP file from multiple files
async function createZipFile(files: Express.Multer.File[]): Promise<{ filePath: string; fileName: string }> {
  const zipFileName = `package_${Date.now()}.zip`;
  const zipPath = path.join(uploadsDir, zipFileName);
  
  return new Promise((resolve, reject) => {
    const output = createWriteStream(zipPath);
    const archive = archiver('zip', { zlib: { level: 9 } });

    output.on('close', () => {
      resolve({ filePath: zipPath, fileName: zipFileName });
    });

    archive.on('error', (err) => {
      reject(err);
    });

    archive.pipe(output);

    files.forEach((file) => {
      archive.file(file.path, { name: file.originalname });
    });

    archive.finalize();
  });
}

export async function registerRoutes(app: Express): Promise<Server> {
  // Upload files endpoint
  app.post("/api/upload", upload.array("files"), async (req, res) => {
    try {
      const files = req.files as Express.Multer.File[];
      const { expiryMinutes, password } = req.body;

      if (!files || files.length === 0) {
        return res.status(400).json({ error: "No files uploaded" });
      }

      const expiryTime = parseInt(expiryMinutes) || 10;
      const expiresAt = new Date(Date.now() + expiryTime * 60 * 1000);
      
      let shareCode: string;
      let attempts = 0;
      do {
        shareCode = generateShareCode();
        attempts++;
      } while (await storage.getFileShareByCode(shareCode) && attempts < 10);

      if (attempts >= 10) {
        return res.status(500).json({ error: "Failed to generate unique share code" });
      }

      let finalFilePath: string;
      let finalFileName: string;
      let fileSize: number;
      let mimeType: string;
      let isMultiple = files.length > 1;

      if (isMultiple) {
        // Create ZIP file
        const { filePath, fileName } = await createZipFile(files);
        finalFilePath = filePath;
        finalFileName = fileName;
        const stats = await fs.stat(filePath);
        fileSize = stats.size;
        mimeType = "application/zip";
        
        // Clean up individual uploaded files
        await Promise.all(files.map(file => fs.unlink(file.path).catch(() => {})));
      } else {
        // Single file
        const file = files[0];
        finalFilePath = file.path;
        finalFileName = file.originalname || file.filename;
        fileSize = file.size;
        mimeType = file.mimetype || mime.lookup(finalFileName) || "application/octet-stream";
      }

      // Hash password if provided
      let passwordHash: string | undefined;
      if (password) {
        passwordHash = await bcrypt.hash(password, 10);
      }

      // Save to storage
      const fileShare = await storage.createFileShare({
        shareCode,
        fileName: finalFileName,
        originalFileName: isMultiple ? `${files.length} files` : files[0].originalname!,
        fileSize,
        mimeType,
        filePath: finalFilePath,
        isMultipleFiles: isMultiple,
        fileCount: files.length,
        passwordHash,
        expiresAt,
      });

      res.json({
        code: shareCode,
        expiresAt: expiresAt.toISOString(),
        fileName: fileShare.originalFileName,
        fileSize: `${(fileSize / 1024 / 1024).toFixed(2)} MB`,
        isPasswordProtected: !!password
      });

    } catch (error) {
      console.error("Upload error:", error);
      res.status(500).json({ error: "Upload failed" });
    }
  });

  // Download file info endpoint
  app.get("/api/download/:code", async (req, res) => {
    try {
      const { code } = req.params;
      const fileShare = await storage.getFileShareByCode(code.toUpperCase());

      if (!fileShare) {
        return res.status(404).json({ error: "File not found" });
      }

      if (fileShare.expiresAt < new Date()) {
        await storage.deleteFileShare(fileShare.id);
        return res.status(410).json({ error: "File has expired" });
      }

      res.json({
        fileName: fileShare.originalFileName,
        fileSize: `${(fileShare.fileSize / 1024 / 1024).toFixed(2)} MB`,
        isMultiple: fileShare.isMultipleFiles,
        fileCount: fileShare.fileCount,
        requiresPassword: !!fileShare.passwordHash,
        expiresAt: fileShare.expiresAt.toISOString()
      });

    } catch (error) {
      console.error("Download info error:", error);
      res.status(500).json({ error: "Failed to get file info" });
    }
  });

  // Download file endpoint
  app.post("/api/download/:code", async (req, res) => {
    try {
      const { code } = req.params;
      const { password } = req.body;
      
      const fileShare = await storage.getFileShareByCode(code.toUpperCase());

      if (!fileShare) {
        return res.status(404).json({ error: "File not found" });
      }

      if (fileShare.expiresAt < new Date()) {
        await storage.deleteFileShare(fileShare.id);
        return res.status(410).json({ error: "File has expired" });
      }

      // Check password if required
      if (fileShare.passwordHash) {
        if (!password) {
          return res.status(401).json({ error: "Password required" });
        }
        
        const isValidPassword = await bcrypt.compare(password, fileShare.passwordHash);
        if (!isValidPassword) {
          return res.status(401).json({ error: "Invalid password" });
        }
      }

      // Check if file exists
      try {
        await fs.access(fileShare.filePath);
      } catch {
        await storage.deleteFileShare(fileShare.id);
        return res.status(404).json({ error: "File no longer available" });
      }

      // Set appropriate headers for download
      res.setHeader('Content-Disposition', `attachment; filename="${fileShare.fileName}"`);
      res.setHeader('Content-Type', fileShare.mimeType);
      res.setHeader('Content-Length', fileShare.fileSize);

      // Stream the file
      const fileStream = createReadStream(fileShare.filePath);
      fileStream.pipe(res);

    } catch (error) {
      console.error("Download error:", error);
      res.status(500).json({ error: "Download failed" });
    }
  });

  // Cleanup expired files (called periodically)
  app.post("/api/cleanup", async (req, res) => {
    try {
      const expiredShares = await storage.getExpiredFileShares();
      
      // Delete physical files
      await Promise.all(
        expiredShares.map(share => 
          fs.unlink(share.filePath).catch(() => {})
        )
      );
      
      // Delete from storage
      await storage.deleteExpiredFileShares();
      
      res.json({ cleaned: expiredShares.length });
    } catch (error) {
      console.error("Cleanup error:", error);
      res.status(500).json({ error: "Cleanup failed" });
    }
  });

  const httpServer = createServer(app);

  // Schedule cleanup every 5 minutes
  setInterval(async () => {
    try {
      const expiredShares = await storage.getExpiredFileShares();
      await Promise.all(
        expiredShares.map(share => 
          fs.unlink(share.filePath).catch(() => {})
        )
      );
      await storage.deleteExpiredFileShares();
      
      if (expiredShares.length > 0) {
        console.log(`Cleaned up ${expiredShares.length} expired files`);
      }
    } catch (error) {
      console.error("Scheduled cleanup error:", error);
    }
  }, 5 * 60 * 1000); // 5 minutes

  return httpServer;
}