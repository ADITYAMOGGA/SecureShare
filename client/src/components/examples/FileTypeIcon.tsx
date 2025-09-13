import FileTypeIcon from '../FileTypeIcon';

export default function FileTypeIconExample() {
  return (
    <div className="p-4 space-y-4">
      <div className="flex items-center gap-4">
        <FileTypeIcon fileName="document.pdf" className="w-8 h-8" />
        <span>document.pdf</span>
      </div>
      <div className="flex items-center gap-4">
        <FileTypeIcon fileName="report.docx" className="w-8 h-8" />
        <span>report.docx</span>
      </div>
      <div className="flex items-center gap-4">
        <FileTypeIcon fileName="photo.jpg" className="w-8 h-8" />
        <span>photo.jpg</span>
      </div>
      <div className="flex items-center gap-4">
        <FileTypeIcon fileName="video.mp4" className="w-8 h-8" />
        <span>video.mp4</span>
      </div>
      <div className="flex items-center gap-4">
        <FileTypeIcon fileName="archive.zip" className="w-8 h-8" />
        <span>archive.zip</span>
      </div>
    </div>
  );
}