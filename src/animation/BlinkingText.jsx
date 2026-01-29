import { useEffect, useState } from "react";

export default function BlinkingText({ text }) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setVisible((prev) => !prev);
    }, 500); 
    return () => clearInterval(interval);
  }, []);

  return (
    <span
      className={`font-bold text-xs ${
        visible ? "opacity-100" : "opacity-0"
      } transition-opacity duration-200`}
    >
      {text}
    </span>
  );
}
