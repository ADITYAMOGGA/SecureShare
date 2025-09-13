import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Sparkles } from "lucide-react";
import { useAnimations } from "./AnimationProvider";

export default function TestAnimationButton() {
  const { triggerFileBurst } = useAnimations();

  const testAnimation = () => {
    // Create mock files
    const mockFiles = [
      new File(['test'], 'document.pdf', { type: 'application/pdf' }),
      new File(['test'], 'image.jpg', { type: 'image/jpeg' }),
      new File(['test'], 'video.mp4', { type: 'video/mp4' }),
      new File(['test'], 'archive.zip', { type: 'application/zip' }),
    ];

    // Get the center of the screen as target
    const rect = {
      left: window.innerWidth / 2 - 100,
      top: window.innerHeight / 2 - 100,
      width: 200,
      height: 200,
    } as DOMRect;

    console.log('🎉 Testing file burst animation!');
    triggerFileBurst(mockFiles, rect);
  };

  return (
    <motion.div
      className="fixed bottom-4 right-4 z-50"
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 2, duration: 0.5 }}
    >
      <motion.div
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <Button
          onClick={testAnimation}
          className="gap-2 shadow-lg"
          data-testid="button-test-animation"
        >
          <Sparkles className="w-4 h-4" />
          Test Animation
        </Button>
      </motion.div>
    </motion.div>
  );
}