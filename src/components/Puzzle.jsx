import React, { useEffect, useState } from "react";
import { Camera, Sparkles, RotateCcw } from "lucide-react";
import Reveal from "./Reveal.jsx";
import SectionEyebrow from "./SectionEyebrow.jsx";
import Confetti from "./Confetti.jsx";
import { shuffledOrder } from "../utils/helpers.js";
import { PUZZLE, PHOTOS, withName } from "../data/content.js";

export default function Puzzle({ momName }) {
  const src = PHOTOS["puzzle-photo"];
  const size = PUZZLE.size;
  const total = size * size;
  const [pieces, setPieces] = useState(() => shuffledOrder(total));
  const [selected, setSelected] = useState(null);
  const [solved, setSolved] = useState(false);
  const [moves, setMoves] = useState(0);

  useEffect(() => {
    if (pieces.every((v, i) => v === i)) {
      setSolved(true);
    }
  }, [pieces]);

  function handlePieceClick(idx) {
    if (solved) return;
    if (selected === null) {
      setSelected(idx);
      return;
    }
    if (selected === idx) {
      setSelected(null);
      return;
    }
    setPieces((prev) => {
      const next = [...prev];
      [next[selected], next[idx]] = [next[idx], next[selected]];
      return next;
    });
    setMoves((m) => m + 1);
    setSelected(null);
  }

  function reset() {
    setPieces(shuffledOrder(total));
    setSolved(false);
    setSelected(null);
    setMoves(0);
  }

  return (
    <section className="section puzzle-section" id="quebra-cabeca">
      <Reveal as="div" className="section-head">
        <SectionEyebrow>{PUZZLE.eyebrow}</SectionEyebrow>
        <h2 className="section-title">{PUZZLE.title}</h2>
        <p className="section-lead">{PUZZLE.lead}</p>
      </Reveal>

      <Reveal className="puzzle-frame">
        {!src ? (
          <div className="puzzle-upload">
            <Camera size={26} strokeWidth={1.2} />
            <p>
              Coloque o arquivo <code>puzzle.jpg</code> em{" "}
              <code>public/photos/</code> para o quebra-cabeça aparecer aqui.
            </p>
          </div>
        ) : (
          <>
            <div
              className={`puzzle-grid ${solved ? "puzzle-grid--solved" : ""}`}
              style={{ "--puzzle-size": size }}
            >
              {pieces.map((correctIndex, pos) => {
                const row = Math.floor(correctIndex / size);
                const col = correctIndex % size;
                const step = 100 / (size - 1);
                return (
                  <button
                    key={pos}
                    type="button"
                    className={`puzzle-piece ${
                      selected === pos ? "puzzle-piece--selected" : ""
                    }`}
                    onClick={() => handlePieceClick(pos)}
                    disabled={solved}
                    style={{
                      backgroundImage: `url(${src})`,
                      backgroundSize: `${size * 100}% ${size * 100}%`,
                      backgroundPosition: `${col * step}% ${row * step}%`,
                    }}
                    aria-label={`Peça ${pos + 1}`}
                  />
                );
              })}

              {solved && (
                <div className="puzzle-win">
                  <Confetti active={solved} />
                  <div className="puzzle-win-card">
                    <Sparkles size={26} />
                    <h3>{withName(PUZZLE.winTitle, momName)}</h3>
                    <p>{PUZZLE.winText}</p>
                    <p className="puzzle-win-final">
                      {withName(PUZZLE.winFinal, momName)}
                    </p>
                  </div>
                </div>
              )}
            </div>

            <div className="puzzle-controls">
              <span className="puzzle-moves">{moves} movimentos</span>
              <button type="button" className="btn btn--ghost" onClick={reset}>
                <RotateCcw size={14} /> {PUZZLE.shuffleButton}
              </button>
            </div>
          </>
        )}
      </Reveal>
    </section>
  );
}
