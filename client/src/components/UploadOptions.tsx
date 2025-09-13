import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card } from "@/components/ui/card";
import { Lock, Clock, Loader2 } from "lucide-react";

interface UploadOptionsProps {
  onUpload: (options: { expiryMinutes: number; password?: string }) => void;
  onCancel: () => void;
  isUploading?: boolean;
}

export default function UploadOptions({ onUpload, onCancel, isUploading }: UploadOptionsProps) {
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
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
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
        
        <AnimatePresence>
          {enablePassword && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="space-y-2"
            >
              <Label htmlFor="password">Enter Password</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter a secure password..."
                data-testid="input-password"
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <motion.div 
        className="flex gap-2 pt-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        <motion.div
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="flex-1"
        >
          <Button
            variant="outline"
            onClick={onCancel}
            className="w-full"
            data-testid="button-cancel"
          >
            Cancel
          </Button>
        </motion.div>
        <motion.div
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="flex-1"
        >
          <Button
            onClick={handleUpload}
            className="w-full"
            disabled={enablePassword && !password || isUploading}
            data-testid="button-upload"
          >
            {isUploading ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Uploading...
              </>
            ) : (
              'Upload File'
            )}
          </Button>
        </motion.div>
      </motion.div>
    </Card>
    </motion.div>
  );
}