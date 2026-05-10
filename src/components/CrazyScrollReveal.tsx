import { motion } from 'motion/react';
import { ReactNode } from 'react';

export const RevealContainer = ({ children, className = "" }: { children: ReactNode, className?: string }) => {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: false, amount: 0.2, margin: "0px 0px -50px 0px" }}
      variants={{
        hidden: { opacity: 0 },
        show: {
          opacity: 1,
          transition: {
            staggerChildren: 0.15,
            delayChildren: 0.1
          }
        }
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export const RevealItem = ({ children, className = "", direction = "up" }: { children: ReactNode, className?: string, direction?: "up" | "down" | "left" | "right" | "zoom" }) => {
  const getTransforms = () => {
    switch(direction) {
      case "up": return { y: 150, z: -200, rotateX: 45 };
      case "down": return { y: -150, z: -200, rotateX: -45 };
      case "left": return { x: 150, z: -200, rotateY: -45 };
      case "right": return { x: -150, z: -200, rotateY: 45 };
      case "zoom": return { z: -500, scale: 0.3 };
      default: return { y: 150, z: -200, rotateX: 45 };
    }
  };

  const hiddenTransforms = getTransforms();

  return (
    <motion.div
      variants={{
        hidden: { 
          opacity: 0, 
          ...hiddenTransforms,
          filter: 'blur(20px)',
        },
        show: { 
          opacity: 1, 
          x: 0,
          y: 0, 
          z: 0,
          rotateX: 0,
          rotateY: 0,
          scale: 1,
          filter: 'blur(0px)',
          transition: {
            type: "spring",
            stiffness: 45,
            damping: 10,
            mass: 0.8,
          }
        }
      }}
      className={className}
      style={{ transformStyle: 'preserve-3d' }}
    >
      {children}
    </motion.div>
  );
};
