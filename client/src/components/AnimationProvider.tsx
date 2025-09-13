import { createContext, useContext, useState, useCallback } from "react";
import { MotionConfig, LazyMotion, domAnimation } from "framer-motion";
import AnimationLayer from "./AnimationLayer";

interface InFlightIcon {
  id: string;
  fileName: string;
  startEdge: 'top' | 'right' | 'bottom' | 'left';
  slotIndex: number;
}

interface SettledIcon {
  id: string;
  fileName: string;
  slotIndex: number;
}

interface AnimationContextValue {
  triggerFileBurst: (files: File[]) => void;
  inFlightIcons: InFlightIcon[];
  settledIcons: SettledIcon[];
  onIconSettled: (id: string) => void;
}

const AnimationContext = createContext<AnimationContextValue | undefined>(undefined);

export const useAnimations = () => {
  const context = useContext(AnimationContext);
  if (!context) {
    return {
      triggerFileBurst: () => {},
      inFlightIcons: [],
      settledIcons: [],
      onIconSettled: () => {}
    };
  }
  return context;
};

export default function AnimationProvider({ children }: { children: React.ReactNode }) {
  const [inFlightIcons, setInFlightIcons] = useState<InFlightIcon[]>([]);
  const [settledIcons, setSettledIcons] = useState<SettledIcon[]>([]);
  const [nextSlotIndex, setNextSlotIndex] = useState(0);

  const triggerFileBurst = useCallback((files: File[]) => {
    const edges: Array<'top' | 'right' | 'bottom' | 'left'> = ['top', 'right', 'bottom', 'left'];
    const MAX_ICONS = 24;
    
    // Limit files and create in-flight icons
    const limitedFiles = files.slice(0, Math.min(files.length, MAX_ICONS - settledIcons.length));
    
    const newInFlightIcons: InFlightIcon[] = limitedFiles.map((file, index) => ({
      id: `icon-${Date.now()}-${index}`,
      fileName: file.name,
      startEdge: edges[index % edges.length],
      slotIndex: nextSlotIndex + index
    }));

    setInFlightIcons(prev => [...prev, ...newInFlightIcons]);
    setNextSlotIndex(prev => prev + limitedFiles.length);
  }, [nextSlotIndex, settledIcons.length]);

  const onIconSettled = useCallback((id: string) => {
    setInFlightIcons(prev => {
      const icon = prev.find(i => i.id === id);
      if (icon) {
        setSettledIcons(settled => [...settled, {
          id: icon.id,
          fileName: icon.fileName,
          slotIndex: icon.slotIndex
        }]);
        return prev.filter(i => i.id !== id);
      }
      return prev;
    });
  }, []);

  return (
    <LazyMotion features={domAnimation}>
      <MotionConfig reducedMotion="user">
        <AnimationContext.Provider value={{ 
          triggerFileBurst, 
          inFlightIcons, 
          settledIcons, 
          onIconSettled 
        }}>
          {children}
          <AnimationLayer />
        </AnimationContext.Provider>
      </MotionConfig>
    </LazyMotion>
  );
}