import { motion } from "framer-motion";
import { createPortal } from "react-dom";
import FileTypeIcon from "./FileTypeIcon";
import { useAnimations } from "./AnimationProvider";

const RAIL_HEIGHT = 120;
const ICON_SIZE = 40;
const GAP = 12;
const PADDING = 16;

export default function AnimationLayer() {
  const { inFlightIcons, settledIcons, onIconSettled } = useAnimations();

  const getStartPosition = (edge: string) => {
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

  const getSlotPosition = (slotIndex: number) => {
    const availableWidth = window.innerWidth - (PADDING * 2);
    const iconsPerRow = Math.floor(availableWidth / (ICON_SIZE + GAP));
    const totalIconWidth = iconsPerRow * (ICON_SIZE + GAP) - GAP;
    const startX = (window.innerWidth - totalIconWidth) / 2;
    
    const row = Math.floor(slotIndex / iconsPerRow);
    const col = slotIndex % iconsPerRow;
    
    return {
      x: startX + col * (ICON_SIZE + GAP),
      y: window.innerHeight - RAIL_HEIGHT + row * (ICON_SIZE + GAP) + PADDING,
      rotate: 0
    };
  };

  if (!inFlightIcons.length && !settledIcons.length) return null;

  const overlay = (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {/* In-flight icons */}
      {inFlightIcons.map((icon) => {
        const startPos = getStartPosition(icon.startEdge);
        const slotPos = getSlotPosition(icon.slotIndex);
        
        return (
          <motion.div
            key={icon.id}
            className="absolute"
            style={{ willChange: 'transform' }}
            initial={{
              x: startPos.x,
              y: startPos.y,
              rotate: startPos.rotate,
              scale: 0.5,
              opacity: 0
            }}
            animate={{
              x: slotPos.x,
              y: slotPos.y,
              rotate: slotPos.rotate,
              scale: 1,
              opacity: 1
            }}
            transition={{
              duration: 1.2,
              type: "spring",
              damping: 15,
              stiffness: 80
            }}
            onAnimationComplete={() => onIconSettled(icon.id)}
          >
            <div className="p-2 bg-card border border-card-border rounded-lg shadow-lg">
              <FileTypeIcon fileName={icon.fileName} className="w-8 h-8" />
            </div>
          </motion.div>
        );
      })}

      {/* Settled icons */}
      {settledIcons.map((icon) => {
        const slotPos = getSlotPosition(icon.slotIndex);
        
        return (
          <motion.div
            key={icon.id}
            className="absolute"
            style={{
              x: slotPos.x,
              y: slotPos.y,
              rotate: slotPos.rotate
            }}
            initial={{ scale: 1, opacity: 1 }}
            animate={{ scale: 1, opacity: 1 }}
          >
            <div className="p-2 bg-card border border-card-border rounded-lg shadow-lg">
              <FileTypeIcon fileName={icon.fileName} className="w-8 h-8" />
            </div>
          </motion.div>
        );
      })}
    </div>
  );

  return createPortal(overlay, document.body);
}