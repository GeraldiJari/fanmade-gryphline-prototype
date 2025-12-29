import React, { useState, useEffect } from "react";

export default function MovingLines({ activePoint }) {
  const [coords, setCoords] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (activePoint) {
      const el = document.getElementById(activePoint);
      if (el) {
        const rect = el.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2 + window.scrollX;
        const centerY = rect.top + rect.height / 2 + window.scrollY;
        setCoords({ x: centerX, y: centerY });
      }
    }
  }, [activePoint]);

  return (
    <>
      {/* Vertical Line */}
      <div
        className="absolute top-0 h-full w-[3px] bg-yellow-400 transition-all duration-700 ease-in-out"
        style={{ left: `${coords.x}px` }}
      />

      {/* Horizontal Line */}
      <div
        className="absolute left-0 w-full h-[3px] bg-yellow-400 transition-all duration-700 ease-in-out"
        style={{ top: `${coords.y}px` }}
      />
    </>
  );
}
