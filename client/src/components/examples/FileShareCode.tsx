import FileShareCode from '../FileShareCode';

export default function FileShareCodeExample() {
  const futureDate = new Date(Date.now() + 15 * 60 * 1000); // 15 minutes from now

  return (
    <div className="p-4 max-w-md">
      <FileShareCode
        code="AB3X9"
        expiresAt={futureDate}
        fileName="presentation.pdf"
        fileSize="2.4 MB"
        isPasswordProtected={true}
        onExpired={() => console.log('File share expired!')}
      />
    </div>
  );
}