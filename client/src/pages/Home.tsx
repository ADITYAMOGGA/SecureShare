import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useToast } from "@/hooks/use-toast";
import UploadZone from "@/components/UploadZone";
import DownloadZone from "@/components/DownloadZone";
import FileShareCode from "@/components/FileShareCode";
import AnimationProvider from "@/components/AnimationProvider";

interface UploadResult {
  code: string;
  expiresAt: string;
  fileName: string;
  fileSize: string;
  isPasswordProtected: boolean;
}

export default function Home() {
  const [uploadResult, setUploadResult] = useState<UploadResult | null>(null);
  const [uploading, setUploading] = useState(false);
  const { toast } = useToast();

  const handleUpload = async (files: File[], options: { expiryMinutes: number; password?: string }) => {
    setUploading(true);
    
    try {
      const startTime = Date.now();
      const formData = new FormData();
      files.forEach(file => {
        formData.append('files', file);
      });
      formData.append('expiryMinutes', options.expiryMinutes.toString());
      if (options.password) {
        formData.append('password', options.password);
      }
      
      const response = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });
      
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.error || 'Upload failed');
      }
      
      // Ensure loading shows for at least 2 seconds
      const elapsedTime = Date.now() - startTime;
      const minLoadingTime = 2000; // 2 seconds
      if (elapsedTime < minLoadingTime) {
        await new Promise(resolve => setTimeout(resolve, minLoadingTime - elapsedTime));
      }
      
      setUploadResult(data);
      
      toast({
        title: "Upload successful!",
        description: `Files uploaded with code: ${data.code}`,
      });
      
    } catch (error) {
      console.error('Upload error:', error);
      toast({
        title: "Upload failed",
        description: error instanceof Error ? error.message : "An unexpected error occurred",
        variant: "destructive",
      });
    } finally {
      setUploading(false);
    }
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
                      expiresAt={new Date(uploadResult.expiresAt)}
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
                ) : uploading ? (
                  <motion.div
                    key="loading"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3 }}
                    className="flex flex-col items-center justify-center py-16 space-y-4"
                  >
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full"
                    />
                    <div className="text-center space-y-2">
                      <h3 className="text-lg font-semibold">Uploading Files...</h3>
                      <p className="text-muted-foreground">
                        Processing your files and generating share code
                      </p>
                    </div>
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
      </div>
    </AnimationProvider>
  );
}