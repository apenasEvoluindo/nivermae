import React, { useMemo } from "react";
import { Heart } from "lucide-react";

export default function FallingHearts({ count = 26 }) {
  const hearts = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 9,
        duration: 9 + Math.random() * 9,
        size: 10 + Math.random() * 22,
        opacity: 0.3 + Math.random() * 0.55,
        drift: -30 + Math.random() * 60,
      })),
    [count]
  );

  return (
    <div className="hearts-field" aria-hidden="true">
      {hearts.map((h) => (
        <Heart
          key={h.id}
          className="falling-heart"
          fill="currentColor"
          strokeWidth={0}
          style={{
            left: `${h.left}%`,
            width: h.size,
            height: h.size,
            opacity: h.opacity,
            animationDelay: `${h.delay}s`,
            animationDuration: `${h.duration}s`,
            "--drift": `${h.drift}px`,
          }}
        />
      ))}
    </div>
  );
}
