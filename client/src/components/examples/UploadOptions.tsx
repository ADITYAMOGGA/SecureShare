import UploadOptions from '../UploadOptions';

export default function UploadOptionsExample() {
  return (
    <div className="p-4 max-w-md">
      <UploadOptions
        onUpload={(options) => console.log('Upload triggered with options:', options)}
        onCancel={() => console.log('Upload cancelled')}
      />
    </div>
  );
}