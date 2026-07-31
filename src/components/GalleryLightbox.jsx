import React, { useEffect } from "react";
import { X, Camera } from "lucide-react";
import { PHOTOS } from "../data/content.js";

export default function GalleryLightbox({ item, onClose }) {
  const src = PHOTOS[item.key];

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="lightbox" onClick={onClose}>
      <div className="lightbox-inner" onClick={(e) => e.stopPropagation()}>
        <button className="lightbox-close" onClick={onClose} aria-label="Fechar">
          <X size={18} />
        </button>
        {src ? (
          <img src={src} alt="" className="lightbox-img" />
        ) : (
          <div className="lightbox-placeholder">
            <Camera size={28} strokeWidth={1.2} />
          </div>
        )}
        <p className="lightbox-caption">{item.caption}</p>
      </div>
    </div>
  );
}
