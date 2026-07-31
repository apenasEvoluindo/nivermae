import React from "react";
import { Sparkles, ChevronDown } from "lucide-react";
import { WELCOME } from "../data/content.js";

export default function Welcome({ momName, onStart }) {
  return (
    <section className="welcome">
      <div className="welcome-glow" aria-hidden="true" />
      <div className="welcome-sparks" aria-hidden="true">
        {Array.from({ length: 14 }).map((_, i) => (
          <span
            key={i}
            style={{
              left: `${(i * 37) % 100}%`,
              animationDelay: `${(i * 0.6) % 6}s`,
              animationDuration: `${5 + (i % 5)}s`,
            }}
          />
        ))}
      </div>

      <div className="welcome-content">
        <span className="welcome-kicker">
          <Sparkles size={14} /> {WELCOME.kicker}
        </span>
        <h1 className="welcome-title">
          Feliz
          <br />
          <em>Aniversário</em>
          <br />
          {momName}
        </h1>
        <p className="welcome-subtitle">
          {WELCOME.subtitleLines.join(" ")}
        </p>
        <button className="btn btn--primary btn--hero" onClick={onStart}>
          {WELCOME.button}
          <ChevronDown size={18} />
        </button>
      </div>

      <div className="welcome-scroll-hint" aria-hidden="true">
        <ChevronDown size={20} />
      </div>
    </section>
  );
}
