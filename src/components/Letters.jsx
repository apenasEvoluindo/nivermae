import React from "react";
import Reveal from "./Reveal.jsx";
import SectionEyebrow from "./SectionEyebrow.jsx";
import EnvelopeCard from "./EnvelopeCard.jsx";
import { LETTERS } from "../data/content.js";

export default function Letters() {
  return (
    <section className="section letters-section" id="cartinhas">
      <Reveal as="div" className="section-head">
        <SectionEyebrow>{LETTERS.eyebrow}</SectionEyebrow>
        <h2 className="section-title">{LETTERS.title}</h2>
        <p className="section-lead">{LETTERS.lead}</p>
      </Reveal>
      <div className="envelopes-grid">
        {LETTERS.items.map((letter, i) => (
          <EnvelopeCard key={letter.id} letter={letter} index={i} />
        ))}
      </div>
    </section>
  );
}
