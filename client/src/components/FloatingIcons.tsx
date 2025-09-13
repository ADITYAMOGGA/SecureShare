import { motion } from "framer-motion";
import { FileText, Image, Video, Archive, File } from "lucide-react";

const icons = [
  { Icon: FileText, color: "text-red-500", delay: 0 },
  { Icon: Image, color: "text-green-500", delay: 0.5 },
  { Icon: Video, color: "text-purple-500", delay: 1 },
  { Icon: Archive, color: "text-yellow-500", delay: 1.5 },
  { Icon: File, color: "text-blue-500", delay: 2 },
];

export default function FloatingIcons() {
  return (
    <div className="fixed inset-0 pointer-events-none z-10 overflow-hidden">
      {icons.map(({ Icon, color, delay }, index) => (
        <motion.div
          key={index}
          className="absolute"
          initial={{
            x: Math.random() * window.innerWidth,
            y: window.innerHeight + 100,
            opacity: 0,
            rotate: Math.random() * 360,
          }}
          animate={{
            y: -100,
            opacity: [0, 0.3, 0.5, 0.3, 0],
            rotate: Math.random() * 360 + 180,
          }}
          transition={{
            duration: 8 + Math.random() * 4,
            delay: delay + Math.random() * 2,
            repeat: Infinity,
            repeatDelay: 5 + Math.random() * 10,
            ease: "linear",
          }}
        >
          <motion.div
            animate={{
              rotate: [0, 10, -10, 0],
              scale: [1, 1.1, 0.9, 1],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="p-3 bg-card/80 backdrop-blur-sm border border-card-border rounded-lg shadow-lg"
          >
            <Icon className={`w-6 h-6 ${color}`} />
          </motion.div>
        </motion.div>
      ))}
    </div>
  );
}