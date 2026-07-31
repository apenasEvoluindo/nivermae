import React from "react";
import { Heart } from "lucide-react";
import FallingHearts from "./FallingHearts.jsx";
import { FINAL, withName } from "../data/content.js";

export default function Final({ momName }) {
  return (
    <section className="final-section" id="final">
      <FallingHearts count={30} />
      <div className="final-content">
        <Heart
          size={34}
          className="final-heart-icon"
          fill="currentColor"
          strokeWidth={0}
        />
        <h2 className="final-title">
          {withName(FINAL.titleLine1, momName)}
          <br />
          <em>{withName(FINAL.titleLine2, momName)}</em>
        </h2>
        <p className="final-text">{FINAL.text}</p>
        <span className="final-sign">{FINAL.sign}</span>
      </div>
    </section>
  );
}
