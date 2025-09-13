import { useState, useCallback, useRef } from "react";
import { useDropzone } from "react-dropzone";
import { motion, AnimatePresence } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Upload, Plus, File } from "lucide-react";
import FileTypeIcon from "./FileTypeIcon";
import UploadOptions from "./UploadOptions";
import { useAnimations } from "./AnimationProvider";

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
  const dropZoneRef = useRef<HTMLDivElement>(null);
  const { triggerFileBurst } = useAnimations();

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const filesWithIds = acceptedFiles.map(file => ({
      file,
      id: Math.random().toString(36).substring(7)
    }));
    
    // Trigger file burst animation
    if (dropZoneRef.current && acceptedFiles.length > 0) {
      const rect = dropZoneRef.current.getBoundingClientRect();
      triggerFileBurst(acceptedFiles, rect);
    }
    
    // Delay showing options to let animation play
    setTimeout(() => {
      setSelectedFiles(filesWithIds);
      setShowOptions(true);
    }, 500);
    
    console.log('Files selected:', acceptedFiles.map(f => f.name));
    console.log('🎉 File burst animation triggered!');
  }, [triggerFileBurst]);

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
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="space-y-4"
      >
        <Card className="p-4">
          <h3 className="font-medium mb-3">Selected Files</h3>
          <div className="space-y-2 max-h-32 overflow-y-auto">
            <AnimatePresence>
              {selectedFiles.map(({ file, id }, index) => (
                <motion.div 
                  key={id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-3 text-sm"
                >
                  <FileTypeIcon fileName={file.name} className="w-4 h-4" />
                  <span className="flex-1 truncate">{file.name}</span>
                  <span className="text-muted-foreground">{formatFileSize(file.size)}</span>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
          {selectedFiles.length > 1 && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="mt-3 p-2 bg-muted rounded text-sm text-muted-foreground"
            >
              Multiple files will be compressed into a ZIP archive
            </motion.div>
          )}
        </Card>
        <UploadOptions onUpload={handleUpload} onCancel={handleCancel} />
      </motion.div>
    );
  }

  return (
    <motion.div
      ref={dropZoneRef}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
    >
      <Card
        {...getRootProps()}
        className={`p-8 border-2 border-dashed cursor-pointer transition-all duration-300 ${
          isDragActive 
            ? 'border-primary bg-primary/10 shadow-lg shadow-primary/25' 
            : 'border-muted-foreground/25 hover:border-primary/50 hover:shadow-md'
        }`}
        data-testid="upload-zone"
      >
        <input {...getInputProps()} />
        <div className="text-center space-y-4">
          <motion.div 
            className="mx-auto w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center"
            animate={isDragActive ? { scale: [1, 1.1, 1], rotate: [0, 5, -5, 0] } : {}}
            transition={{ duration: 0.6, repeat: isDragActive ? Infinity : 0 }}
          >
            {isDragActive ? (
              <motion.div
                animate={{ y: [-5, 5, -5] }}
                transition={{ duration: 1, repeat: Infinity, ease: "easeInOut" }}
              >
                <Upload className="w-8 h-8 text-primary" />
              </motion.div>
            ) : (
              <motion.div
                whileHover={{ rotate: 90 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
              >
                <Plus className="w-8 h-8 text-primary" />
              </motion.div>
            )}
          </motion.div>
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
    </motion.div>
  );
}