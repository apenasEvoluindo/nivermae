import React from "react";
import { Camera } from "lucide-react";

// Exibe uma foto fixa (vinda de public/photos/, ver src/data/content.js).
// Se o arquivo ainda não existir, mostra um placeholder discreto no lugar.
export default function PhotoSlot({
  src,
  label,
  aspect = "4 / 5",
  shape = "soft",
}) {
  return (
    <div
      className={`photo-slot photo-slot--${shape}`}
      style={{ aspectRatio: aspect }}
    >
      {src ? (
        <img src={src} alt={label} draggable={false} />
      ) : (
        <div className="photo-placeholder">
          <Camera size={20} strokeWidth={1.2} />
          <span>{label}</span>
        </div>
      )}
    </div>
  );
}
