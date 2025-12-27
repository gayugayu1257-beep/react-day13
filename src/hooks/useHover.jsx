import { useRef, useState, useEffect } from "react";

const useHover = () => {
  const ref = useRef();
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    node.addEventListener("mouseenter", () => setHovered(true));
    node.addEventListener("mouseleave", () => setHovered(false));
  }, []);

  return [hovered, ref];
};

export default useHover;
