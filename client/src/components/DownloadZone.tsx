import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Download, AlertCircle, Loader2 } from "lucide-react";
import FileTypeIcon from "./FileTypeIcon";
import PasswordModal from "./PasswordModal";

interface FileInfo {
  fileName: string;
  fileSize: string;
  isMultiple: boolean;
  fileCount?: number;
  requiresPassword: boolean;
  expiresAt: string;
}

interface DownloadZoneProps {
  onDownload: (code: string, password?: string) => void;
}

export default function DownloadZone({ onDownload }: DownloadZoneProps) {
  const [code, setCode] = useState('');
  const [fileInfo, setFileInfo] = useState<FileInfo | null>(null);
  const [error, setError] = useState<string>('');
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [passwordError, setPasswordError] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [downloading, setDownloading] = useState(false);


  const handleLookup = async () => {
    const upperCode = code.toUpperCase();
    setError('');
    setFileInfo(null);
    
    if (upperCode.length !== 5) {
      setError('Please enter a 5-digit code');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`/api/download/${upperCode}`);
      const data = await response.json();
      
      if (!response.ok) {
        setError(data.error || 'Failed to find file');
        return;
      }
      
      setFileInfo(data);
    } catch (err) {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = () => {
    if (!fileInfo) return;

    if (fileInfo.requiresPassword) {
      setShowPasswordModal(true);
    } else {
      initiateDownload();
    }
  };

  const initiateDownload = async (password?: string) => {
    if (!fileInfo) return;
    
    setDownloading(true);
    try {
      const response = await fetch(`/api/download/${code.toUpperCase()}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ password }),
      });
      
      if (!response.ok) {
        const data = await response.json();
        if (password) {
          setPasswordError(data.error || 'Download failed');
          return;
        } else {
          setError(data.error || 'Download failed');
          return;
        }
      }
      
      // Get filename from response headers or use default
      const contentDisposition = response.headers.get('content-disposition');
      let filename = fileInfo.fileName;
      if (contentDisposition) {
        const match = contentDisposition.match(/filename="(.+)"/);
        if (match) filename = match[1];
      }
      
      // Create blob and download
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.style.display = 'none';
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
      
      // Clear password modal if it was open
      setShowPasswordModal(false);
      setPasswordError('');
      
    } catch (err) {
      const errorMsg = 'Network error. Please try again.';
      if (password) {
        setPasswordError(errorMsg);
      } else {
        setError(errorMsg);
      }
    } finally {
      setDownloading(false);
    }
  };

  const handlePasswordSubmit = (password: string) => {
    setPasswordError('');
    initiateDownload(password);
  };

  const formatCode = (value: string) => {
    return value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 5);
  };

  return (
    <div className="space-y-4">
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Download Files</h3>
        
        <div className="space-y-4">
          <div className="flex gap-2">
            <Input
              type="text"
              value={code}
              onChange={(e) => setCode(formatCode(e.target.value))}
              placeholder="Enter 5-digit code"
              className="flex-1 font-mono text-center tracking-wider"
              maxLength={5}
              data-testid="input-download-code"
            />
            <Button
              onClick={handleLookup}
              disabled={code.length !== 5 || loading}
              data-testid="button-lookup"
            >
              {loading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                'Lookup'
              )}
            </Button>
          </div>

          {error && (
            <div className="flex items-center gap-2 text-sm text-destructive">
              <AlertCircle className="w-4 h-4" />
              <span>{error}</span>
            </div>
          )}
        </div>
      </Card>

      {fileInfo && (
        <Card className="p-6">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <FileTypeIcon 
                fileName={fileInfo.isMultiple ? 'archive.zip' : fileInfo.fileName} 
                className="w-8 h-8" 
              />
              <div className="flex-1">
                <h4 className="font-medium">
                  {fileInfo.isMultiple 
                    ? `${fileInfo.fileCount} items compressed`
                    : fileInfo.fileName
                  }
                </h4>
                <p className="text-sm text-muted-foreground">{fileInfo.fileSize}</p>
                <p className="text-xs text-muted-foreground">
                  Expires: {new Date(fileInfo.expiresAt).toLocaleString()}
                </p>
              </div>
            </div>

            {fileInfo.isMultiple && (
              <div className="text-sm text-muted-foreground bg-muted p-3 rounded">
                This package contains multiple files compressed into a ZIP archive
              </div>
            )}

            <Button
              onClick={handleDownload}
              className="w-full"
              size="lg"
              disabled={downloading}
              data-testid="button-download"
            >
              {downloading ? (
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              ) : (
                <Download className="w-4 h-4 mr-2" />
              )}
              {downloading ? 'Downloading...' : `Download ${fileInfo.isMultiple ? 'ZIP' : 'File'}`}
            </Button>
          </div>
        </Card>
      )}

      <PasswordModal
        isOpen={showPasswordModal}
        onClose={() => {
          setShowPasswordModal(false);
          setPasswordError('');
        }}
        onSubmit={handlePasswordSubmit}
        error={passwordError}
      />
    </div>
  );
}