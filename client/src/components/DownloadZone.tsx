import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Download, AlertCircle } from "lucide-react";
import FileTypeIcon from "./FileTypeIcon";
import PasswordModal from "./PasswordModal";

interface FileInfo {
  name: string;
  size: string;
  isMultiple: boolean;
  itemCount?: number;
  requiresPassword: boolean;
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

  // Mock file lookup based on code
  const mockFiles: Record<string, FileInfo> = {
    'AB3X9': {
      name: 'presentation.pdf',
      size: '2.4 MB',
      isMultiple: false,
      requiresPassword: true
    },
    'XY7K2': {
      name: 'package.zip',
      size: '15.8 MB',
      isMultiple: true,
      itemCount: 5,
      requiresPassword: false
    },
    'QW8R5': {
      name: 'expired-file.pdf',
      size: '1.2 MB',
      isMultiple: false,
      requiresPassword: false
    }
  };

  const handleLookup = () => {
    const upperCode = code.toUpperCase();
    setError('');
    
    if (upperCode.length !== 5) {
      setError('Please enter a 5-digit code');
      return;
    }

    if (upperCode === 'QW8R5') {
      setError('This file has expired. Please upload again.');
      setFileInfo(null);
      return;
    }

    const file = mockFiles[upperCode];
    if (!file) {
      setError('Invalid code. Please check and try again.');
      setFileInfo(null);
      return;
    }

    console.log('File found:', file);
    setFileInfo(file);
  };

  const handleDownload = () => {
    if (!fileInfo) return;

    if (fileInfo.requiresPassword) {
      setShowPasswordModal(true);
    } else {
      console.log('Download started for:', fileInfo.name);
      onDownload(code);
    }
  };

  const handlePasswordSubmit = (password: string) => {
    // Mock password validation
    if (password === 'wrong') {
      setPasswordError('Invalid password. Please try again.');
      return;
    }
    
    setPasswordError('');
    setShowPasswordModal(false);
    console.log('Download started with password for:', fileInfo?.name);
    onDownload(code, password);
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
              disabled={code.length !== 5}
              data-testid="button-lookup"
            >
              Lookup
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
                fileName={fileInfo.isMultiple ? 'archive.zip' : fileInfo.name} 
                className="w-8 h-8" 
              />
              <div className="flex-1">
                <h4 className="font-medium">
                  {fileInfo.isMultiple 
                    ? `${fileInfo.itemCount} items in ${fileInfo.name}`
                    : fileInfo.name
                  }
                </h4>
                <p className="text-sm text-muted-foreground">{fileInfo.size}</p>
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
              data-testid="button-download"
            >
              <Download className="w-4 h-4 mr-2" />
              Download {fileInfo.isMultiple ? 'ZIP' : 'File'}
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