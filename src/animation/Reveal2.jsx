import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function Reveal2({ children }) {
  const ref = useRef(null);
  const isInView = useInView(ref, {
    once: false,        // scroll буцаахад дахин animate
    margin: "-250px",
  });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 80 }}
      animate={
        isInView
          ? { opacity: 1, y: 0 }
          : { opacity: 0, y: 80 }
      }
      transition={{
        duration: 0.9,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      {children}
    </motion.div>
  );
}
