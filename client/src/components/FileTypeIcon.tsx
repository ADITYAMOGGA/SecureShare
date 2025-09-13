import { FileText, Image, Video, Archive, File } from "lucide-react";

interface FileTypeIconProps {
  fileName: string;
  className?: string;
}

export default function FileTypeIcon({ fileName, className = "w-6 h-6" }: FileTypeIconProps) {
  const extension = fileName.split('.').pop()?.toLowerCase() || '';
  
  const getIcon = () => {
    if (['pdf'].includes(extension)) {
      return <FileText className={`${className} text-red-500`} />;
    }
    if (['doc', 'docx'].includes(extension)) {
      return <FileText className={`${className} text-blue-500`} />;
    }
    if (['jpg', 'jpeg', 'png', 'gif', 'svg', 'webp'].includes(extension)) {
      return <Image className={`${className} text-green-500`} />;
    }
    if (['mp4', 'avi', 'mov', 'wmv', 'webm'].includes(extension)) {
      return <Video className={`${className} text-purple-500`} />;
    }
    if (['zip', 'rar', '7z', 'tar'].includes(extension)) {
      return <Archive className={`${className} text-yellow-500`} />;
    }
    return <File className={`${className} text-muted-foreground`} />;
  };

  return getIcon();
}