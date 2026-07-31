import React, { useState } from "react";
import { Mail, X } from "lucide-react";
import Reveal from "./Reveal.jsx";

export default function EnvelopeCard({ letter, index }) {
  const [open, setOpen] = useState(false);
  return (
    <Reveal delay={index * 80} className="envelope-wrap">
      <button
        type="button"
        className={`envelope ${open ? "envelope--open" : ""}`}
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
      >
        <span className="envelope-flap" />
        <span className="envelope-body">
          <Mail size={20} strokeWidth={1.3} />
          <span className="envelope-title">{letter.title}</span>
        </span>
        <span className="envelope-letter" aria-hidden={!open}>
          <span className="envelope-letter-text">{letter.body}</span>
          <span className="envelope-hint">
            <X size={13} /> fechar
          </span>
        </span>
      </button>
    </Reveal>
  );
}
