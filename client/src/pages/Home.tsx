import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import UploadZone from "@/components/UploadZone";
import DownloadZone from "@/components/DownloadZone";
import FileShareCode from "@/components/FileShareCode";
import AnimationProvider from "@/components/AnimationProvider";
import FloatingIcons from "@/components/FloatingIcons";
import TestAnimationButton from "@/components/TestAnimationButton";

interface UploadResult {
  code: string;
  expiresAt: Date;
  fileName: string;
  fileSize: string;
  isPasswordProtected: boolean;
}

export default function Home() {
  const [uploadResult, setUploadResult] = useState<UploadResult | null>(null);

  const handleUpload = (files: File[], options: { expiryMinutes: number; password?: string }) => {
    // Mock upload process
    const code = Math.random().toString(36).substring(2, 7).toUpperCase();
    const expiresAt = new Date(Date.now() + options.expiryMinutes * 60 * 1000);
    
    // Calculate total size and name
    const totalSize = files.reduce((acc, file) => acc + file.size, 0);
    const formatFileSize = (bytes: number) => {
      if (bytes === 0) return '0 Bytes';
      const k = 1024;
      const sizes = ['Bytes', 'KB', 'MB', 'GB'];
      const i = Math.floor(Math.log(bytes) / Math.log(k));
      return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    };

    const fileName = files.length === 1 ? files[0].name : `${files.length} files.zip`;
    
    console.log('Upload completed:', { code, files: files.map(f => f.name), options });
    
    setUploadResult({
      code,
      expiresAt,
      fileName,
      fileSize: formatFileSize(totalSize),
      isPasswordProtected: !!options.password
    });
  };

  const handleDownload = (code: string, password?: string) => {
    console.log('Download started:', { code, password });
    // In a real app, this would trigger the actual download
  };

  const handleExpired = () => {
    console.log('Upload expired, clearing state');
    setUploadResult(null);
  };

  const resetUpload = () => {
    setUploadResult(null);
  };

  return (
    <AnimationProvider>
      <div className="min-h-screen bg-background">
        <FloatingIcons />
        <div className="container mx-auto px-4 py-8">
          <motion.div 
            className="text-center mb-12"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <motion.h1 
              className="text-4xl font-bold mb-4"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              SecureShare
            </motion.h1>
            <motion.p 
              className="text-xl text-muted-foreground"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.5 }}
            >
              Fast, secure file sharing with password protection and auto-expiry
            </motion.p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {/* Upload Section */}
            <motion.div 
              className="space-y-6"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6, duration: 0.5 }}
            >
              <div className="text-center">
                <h2 className="text-2xl font-semibold mb-2">Send Files</h2>
                <p className="text-muted-foreground">
                  Upload files to share with others
                </p>
              </div>
              
              <AnimatePresence mode="wait">
                {uploadResult ? (
                  <motion.div 
                    key="result"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-4"
                  >
                    <FileShareCode
                      code={uploadResult.code}
                      expiresAt={uploadResult.expiresAt}
                      fileName={uploadResult.fileName}
                      fileSize={uploadResult.fileSize}
                      isPasswordProtected={uploadResult.isPasswordProtected}
                      onExpired={handleExpired}
                    />
                    <motion.button
                      onClick={resetUpload}
                      className="w-full text-sm text-muted-foreground hover:text-foreground transition-colors"
                      data-testid="button-upload-new"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      Upload new files
                    </motion.button>
                  </motion.div>
                ) : (
                  <motion.div
                    key="upload"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3 }}
                  >
                    <UploadZone onUpload={handleUpload} />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>

            {/* Download Section */}
            <motion.div 
              className="space-y-6"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8, duration: 0.5 }}
            >
              <div className="text-center">
                <h2 className="text-2xl font-semibold mb-2">Receive Files</h2>
                <p className="text-muted-foreground">
                  Enter a 5-digit code to download
                </p>
              </div>
              
              <DownloadZone onDownload={handleDownload} />
            </motion.div>
          </div>

          {/* Footer */}
          <motion.div 
            className="text-center mt-16 text-sm text-muted-foreground"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.5 }}
          >
            <p>Files are automatically deleted after expiry for your security</p>
          </motion.div>
        </div>
        <TestAnimationButton />
      </div>
    </AnimationProvider>
  );
}