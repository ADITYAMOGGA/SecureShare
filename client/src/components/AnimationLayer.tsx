import { motion, AnimatePresence } from "framer-motion";
import { createPortal } from "react-dom";
import FileTypeIcon from "./FileTypeIcon";

interface FileIconData {
  id: string;
  fileName: string;
  startEdge: 'top' | 'right' | 'bottom' | 'left';
  targetRect: DOMRect;
}

interface AnimationLayerProps {
  files: FileIconData[];
}

export default function AnimationLayer({ files }: AnimationLayerProps) {
  const getStartPosition = (edge: string, targetRect: DOMRect) => {
    const viewport = {
      width: window.innerWidth,
      height: window.innerHeight
    };
    
    const randomOffset = () => Math.random() * 0.6 + 0.2; // 20% to 80% of screen
    
    switch (edge) {
      case 'top':
        return {
          x: viewport.width * randomOffset(),
          y: -100,
          rotate: -15 + Math.random() * 30
        };
      case 'right':
        return {
          x: viewport.width + 100,
          y: viewport.height * randomOffset(),
          rotate: -15 + Math.random() * 30
        };
      case 'bottom':
        return {
          x: viewport.width * randomOffset(),
          y: viewport.height + 100,
          rotate: -15 + Math.random() * 30
        };
      case 'left':
        return {
          x: -100,
          y: viewport.height * randomOffset(),
          rotate: -15 + Math.random() * 30
        };
      default:
        return { x: -100, y: -100, rotate: 0 };
    }
  };

  const getTargetPosition = (targetRect: DOMRect) => ({
    x: targetRect.left + targetRect.width / 2,
    y: targetRect.top + targetRect.height / 2,
    rotate: 0
  });

  if (!files.length) return null;
  
  console.log('🚀 AnimationLayer rendering with files:', files.length);

  const overlay = (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      <AnimatePresence mode="popLayout">
        {files.map((file, index) => {
          const startPos = getStartPosition(file.startEdge, file.targetRect);
          const targetPos = getTargetPosition(file.targetRect);
          
          return (
            <motion.div
              key={file.id}
              className="absolute"
              style={{
                willChange: 'transform'
              }}
              initial={{
                x: startPos.x,
                y: startPos.y,
                rotate: startPos.rotate,
                scale: 0.5,
                opacity: 0
              }}
              animate={{
                x: targetPos.x,
                y: targetPos.y,
                rotate: targetPos.rotate,
                scale: 1,
                opacity: 1
              }}
              exit={{
                scale: 0.3,
                opacity: 0,
                transition: { duration: 0.2 }
              }}
              transition={{
                duration: 0.8 + index * 0.1,
                delay: index * 0.05,
                type: "spring",
                damping: 20,
                stiffness: 100
              }}
            >
              <motion.div
                animate={{
                  rotate: [0, 5, -5, 0],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="p-2 bg-card border border-card-border rounded-lg shadow-lg"
              >
                <FileTypeIcon fileName={file.fileName} className="w-8 h-8" />
              </motion.div>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );

  return createPortal(overlay, document.body);
}