import DownloadZone from '../DownloadZone';

export default function DownloadZoneExample() {
  return (
    <div className="p-4 max-w-md">
      <DownloadZone
        onDownload={(code, password) => {
          console.log('Download triggered!');
          console.log('Code:', code);
          console.log('Password:', password || 'None');
        }}
      />
      <div className="mt-4 text-xs text-muted-foreground space-y-1">
        <p>Try codes: AB3X9 (password protected), XY7K2 (multiple files), QW8R5 (expired)</p>
      </div>
    </div>
  );
}