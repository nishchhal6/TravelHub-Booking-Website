import React, { useEffect, useState, useCallback } from "react";
import { motion } from "framer-motion";

interface TrailPoint {
  x: number;
  y: number;
  id: number;
  timestamp: number;
}

const CursorTrail: React.FC = () => {
  const [trail, setTrail] = useState<TrailPoint[]>([]);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    let trailIndex = 0;
    let animationFrame: number;

    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    const updateTrail = () => {
      setTrail((prevTrail) => {
        const now = Date.now();
        const newTrail = prevTrail.filter(
          (point) => now - point.timestamp < 1000
        );

        // Add new point
        newTrail.push({
          x: mousePosition.x,
          y: mousePosition.y,
          id: trailIndex++,
          timestamp: now,
        });

        // Keep only last 20 points
        if (newTrail.length > 20) {
          newTrail.splice(0, newTrail.length - 20);
        }

        return newTrail;
      });

      animationFrame = requestAnimationFrame(updateTrail);
    };

    document.addEventListener("mousemove", handleMouseMove);
    animationFrame = requestAnimationFrame(updateTrail);

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animationFrame);
    };
  }, [mousePosition]);
};

export default CursorTrail;
