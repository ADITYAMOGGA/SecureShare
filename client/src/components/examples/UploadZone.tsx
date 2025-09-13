import UploadZone from '../UploadZone';

export default function UploadZoneExample() {
  return (
    <div className="p-4 max-w-md">
      <UploadZone
        onUpload={(files, options) => {
          console.log('Upload triggered!');
          console.log('Files:', files.map(f => f.name));
          console.log('Options:', options);
        }}
      />
    </div>
  );
}