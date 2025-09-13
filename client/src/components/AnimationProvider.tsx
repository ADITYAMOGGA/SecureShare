import { createContext, useContext, useState, useCallback } from "react";
import { MotionConfig, LazyMotion, domAnimation } from "framer-motion";
import AnimationLayer from "./AnimationLayer";

interface FileIconData {
  id: string;
  fileName: string;
  startEdge: 'top' | 'right' | 'bottom' | 'left';
  targetRect: DOMRect;
}

interface AnimationContextValue {
  triggerFileBurst: (files: File[], targetRect: DOMRect) => void;
}

const AnimationContext = createContext<AnimationContextValue | undefined>(undefined);

export const useAnimations = () => {
  const context = useContext(AnimationContext);
  if (!context) {
    // Return a no-op function if provider is not available
    return {
      triggerFileBurst: () => {}
    };
  }
  return context;
};

export default function AnimationProvider({ children }: { children: React.ReactNode }) {
  const [burstFiles, setBurstFiles] = useState<FileIconData[]>([]);

  const triggerFileBurst = useCallback((files: File[], targetRect: DOMRect) => {
    const edges: Array<'top' | 'right' | 'bottom' | 'left'> = ['top', 'right', 'bottom', 'left'];
    
    // Limit to 12 icons for performance, distribute evenly across edges
    const limitedFiles = files.slice(0, 12);
    
    const fileIcons: FileIconData[] = limitedFiles.map((file, index) => ({
      id: `burst-${Date.now()}-${index}`,
      fileName: file.name,
      startEdge: edges[index % edges.length],
      targetRect
    }));

    setBurstFiles(fileIcons);
    
    // Clear after animation completes
    setTimeout(() => {
      setBurstFiles([]);
    }, 2000);
  }, []);

  return (
    <LazyMotion features={domAnimation}>
      <MotionConfig reducedMotion="user">
        <AnimationContext.Provider value={{ triggerFileBurst }}>
          {children}
          <AnimationLayer files={burstFiles} />
        </AnimationContext.Provider>
      </MotionConfig>
    </LazyMotion>
  );
}