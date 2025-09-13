import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card } from "@/components/ui/card";
import { Lock, Clock } from "lucide-react";

interface UploadOptionsProps {
  onUpload: (options: { expiryMinutes: number; password?: string }) => void;
  onCancel: () => void;
}

export default function UploadOptions({ onUpload, onCancel }: UploadOptionsProps) {
  const [expiryMinutes, setExpiryMinutes] = useState(10);
  const [enablePassword, setEnablePassword] = useState(false);
  const [password, setPassword] = useState('');

  const handleUpload = () => {
    const options = {
      expiryMinutes,
      password: enablePassword && password ? password : undefined
    };
    console.log('Upload options:', options);
    onUpload(options);
  };

  return (
    <Card className="p-6 space-y-6">
      <h3 className="text-lg font-semibold">Upload Options</h3>
      
      <div className="space-y-2">
        <Label htmlFor="expiry" className="flex items-center gap-2">
          <Clock className="w-4 h-4" />
          Expiry Time
        </Label>
        <Select value={expiryMinutes.toString()} onValueChange={(value) => setExpiryMinutes(parseInt(value))}>
          <SelectTrigger data-testid="select-expiry">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="10">10 minutes</SelectItem>
            <SelectItem value="30">30 minutes</SelectItem>
            <SelectItem value="60">1 hour</SelectItem>
            <SelectItem value="1440">24 hours</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <Label htmlFor="password-toggle" className="flex items-center gap-2">
            <Lock className="w-4 h-4" />
            Password Protection
          </Label>
          <Switch
            id="password-toggle"
            checked={enablePassword}
            onCheckedChange={setEnablePassword}
            data-testid="switch-password"
          />
        </div>
        
        {enablePassword && (
          <div className="space-y-2">
            <Label htmlFor="password">Enter Password</Label>
            <Input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter a secure password..."
              data-testid="input-password"
            />
          </div>
        )}
      </div>

      <div className="flex gap-2 pt-4">
        <Button
          variant="outline"
          onClick={onCancel}
          className="flex-1"
          data-testid="button-cancel"
        >
          Cancel
        </Button>
        <Button
          onClick={handleUpload}
          className="flex-1"
          disabled={enablePassword && !password}
          data-testid="button-upload"
        >
          Upload File
        </Button>
      </div>
    </Card>
  );
}