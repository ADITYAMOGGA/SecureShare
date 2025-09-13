import { useState } from "react";
import UploadZone from "@/components/UploadZone";
import DownloadZone from "@/components/DownloadZone";
import FileShareCode from "@/components/FileShareCode";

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
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">SecureShare</h1>
          <p className="text-xl text-muted-foreground">
            Fast, secure file sharing with password protection and auto-expiry
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Upload Section */}
          <div className="space-y-6">
            <div className="text-center">
              <h2 className="text-2xl font-semibold mb-2">Send Files</h2>
              <p className="text-muted-foreground">
                Upload files to share with others
              </p>
            </div>
            
            {uploadResult ? (
              <div className="space-y-4">
                <FileShareCode
                  code={uploadResult.code}
                  expiresAt={uploadResult.expiresAt}
                  fileName={uploadResult.fileName}
                  fileSize={uploadResult.fileSize}
                  isPasswordProtected={uploadResult.isPasswordProtected}
                  onExpired={handleExpired}
                />
                <button
                  onClick={resetUpload}
                  className="w-full text-sm text-muted-foreground hover:text-foreground transition-colors"
                  data-testid="button-upload-new"
                >
                  Upload new files
                </button>
              </div>
            ) : (
              <UploadZone onUpload={handleUpload} />
            )}
          </div>

          {/* Download Section */}
          <div className="space-y-6">
            <div className="text-center">
              <h2 className="text-2xl font-semibold mb-2">Receive Files</h2>
              <p className="text-muted-foreground">
                Enter a 5-digit code to download
              </p>
            </div>
            
            <DownloadZone onDownload={handleDownload} />
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-16 text-sm text-muted-foreground">
          <p>Files are automatically deleted after expiry for your security</p>
        </div>
      </div>
    </div>
  );
}