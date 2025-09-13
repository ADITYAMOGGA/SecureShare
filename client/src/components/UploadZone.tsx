import { useState, useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { Card } from "@/components/ui/card";
import { Upload, Plus, File } from "lucide-react";
import FileTypeIcon from "./FileTypeIcon";
import UploadOptions from "./UploadOptions";

interface SelectedFile {
  file: File;
  id: string;
}

interface UploadZoneProps {
  onUpload: (files: File[], options: { expiryMinutes: number; password?: string }) => void;
}

export default function UploadZone({ onUpload }: UploadZoneProps) {
  const [selectedFiles, setSelectedFiles] = useState<SelectedFile[]>([]);
  const [showOptions, setShowOptions] = useState(false);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const filesWithIds = acceptedFiles.map(file => ({
      file,
      id: Math.random().toString(36).substring(7)
    }));
    setSelectedFiles(filesWithIds);
    setShowOptions(true);
    console.log('Files selected:', acceptedFiles.map(f => f.name));
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    multiple: true,
  });

  const handleUpload = (options: { expiryMinutes: number; password?: string }) => {
    const files = selectedFiles.map(sf => sf.file);
    onUpload(files, options);
    setSelectedFiles([]);
    setShowOptions(false);
  };

  const handleCancel = () => {
    setSelectedFiles([]);
    setShowOptions(false);
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  if (showOptions) {
    return (
      <div className="space-y-4">
        <Card className="p-4">
          <h3 className="font-medium mb-3">Selected Files</h3>
          <div className="space-y-2 max-h-32 overflow-y-auto">
            {selectedFiles.map(({ file, id }) => (
              <div key={id} className="flex items-center gap-3 text-sm">
                <FileTypeIcon fileName={file.name} className="w-4 h-4" />
                <span className="flex-1 truncate">{file.name}</span>
                <span className="text-muted-foreground">{formatFileSize(file.size)}</span>
              </div>
            ))}
          </div>
          {selectedFiles.length > 1 && (
            <div className="mt-3 p-2 bg-muted rounded text-sm text-muted-foreground">
              Multiple files will be compressed into a ZIP archive
            </div>
          )}
        </Card>
        <UploadOptions onUpload={handleUpload} onCancel={handleCancel} />
      </div>
    );
  }

  return (
    <Card
      {...getRootProps()}
      className={`p-8 border-2 border-dashed cursor-pointer transition-colors ${
        isDragActive ? 'border-primary bg-primary/5' : 'border-muted-foreground/25 hover:border-primary/50'
      }`}
      data-testid="upload-zone"
    >
      <input {...getInputProps()} />
      <div className="text-center space-y-4">
        <div className="mx-auto w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
          {isDragActive ? (
            <Upload className="w-8 h-8 text-primary animate-bounce" />
          ) : (
            <Plus className="w-8 h-8 text-primary" />
          )}
        </div>
        <div>
          <h3 className="text-lg font-semibold mb-2">
            {isDragActive ? 'Drop files here' : 'Upload Files'}
          </h3>
          <p className="text-muted-foreground">
            {isDragActive 
              ? 'Release to select files' 
              : 'Click or drop files/folders to share'
            }
          </p>
          <p className="text-sm text-muted-foreground mt-1">
            Multiple files will be automatically compressed
          </p>
        </div>
      </div>
    </Card>
  );
}