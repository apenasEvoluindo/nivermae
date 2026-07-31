import React, { useState } from "react";
import Reveal from "./Reveal.jsx";
import SectionEyebrow from "./SectionEyebrow.jsx";
import PhotoSlot from "./PhotoSlot.jsx";
import GalleryLightbox from "./GalleryLightbox.jsx";
import { GALLERY, PHOTOS } from "../data/content.js";

export default function Gallery() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section className="section gallery-section" id="galeria">
      <Reveal as="div" className="section-head">
        <SectionEyebrow>{GALLERY.eyebrow}</SectionEyebrow>
        <h2 className="section-title">{GALLERY.title}</h2>
        <p className="section-lead">{GALLERY.lead}</p>
      </Reveal>

      <div className="gallery-grid">
        {GALLERY.items.map((item, i) => (
          <Reveal key={item.key} delay={i * 50} className="gallery-cell">
            <button
              type="button"
              className="gallery-open"
              onClick={() => setOpenIndex(i)}
              aria-label="Ampliar foto"
            >
              <PhotoSlot src={PHOTOS[item.key]} label="foto" aspect="1 / 1" />
            </button>
          </Reveal>
        ))}
      </div>

      {openIndex !== null && (
        <GalleryLightbox
          item={GALLERY.items[openIndex]}
          onClose={() => setOpenIndex(null)}
        />
      )}
    </section>
  );
}
