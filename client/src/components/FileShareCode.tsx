import { useState } from "react";
import { Copy, Check, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import CountdownTimer from "./CountdownTimer";

interface FileShareCodeProps {
  code: string;
  expiresAt: Date;
  fileName: string;
  fileSize: string;
  isPasswordProtected: boolean;
  onExpired?: () => void;
}

export default function FileShareCode({ 
  code, 
  expiresAt, 
  fileName, 
  fileSize, 
  isPasswordProtected,
  onExpired 
}: FileShareCodeProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    console.log('Code copied to clipboard!');
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Card className="p-6 text-center space-y-4">
      <div>
        <h3 className="text-lg font-semibold mb-2">Share Code</h3>
        <div className="flex items-center justify-center gap-2 mb-4">
          <div className="animated-border px-4 py-2">
            <span className="text-4xl font-mono font-bold tracking-wider text-primary">
              {code}
            </span>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={handleCopy}
            data-testid="button-copy-code"
            className="hover-elevate"
          >
            {copied ? <Check className="w-4 h-4 text-success" /> : <Copy className="w-4 h-4" />}
          </Button>
        </div>
      </div>

      <div className="flex items-center justify-center">
        <CountdownTimer expiresAt={expiresAt} onExpired={onExpired} />
      </div>

      <div className="border-t pt-4 space-y-2">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">File:</span>
          <span className="font-medium">{fileName}</span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Size:</span>
          <span>{fileSize}</span>
        </div>
        {isPasswordProtected && (
          <div className="flex items-center justify-center gap-2 text-sm text-warning">
            <Lock className="w-4 h-4" />
            <span>Password Protected</span>
          </div>
        )}
      </div>
    </Card>
  );
}