import React, { useEffect, useRef, useState } from "react";
import { useName } from "./hooks/useName.js";
import { MOM_DEFAULT_NAME } from "./data/content.js";

import CustomizePanel from "./components/CustomizePanel.jsx";
import Welcome from "./components/Welcome.jsx";
import Gallery from "./components/Gallery.jsx";
import Letters from "./components/Letters.jsx";
import Puzzle from "./components/Puzzle.jsx";
import Final from "./components/Final.jsx";

export default function App() {
  const [momName, setMomName] = useName(MOM_DEFAULT_NAME);
  const [started, setStarted] = useState(false);
  const [progress, setProgress] = useState(0);
  const contentRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const scrollTop = h.scrollTop || document.body.scrollTop;
      const height = h.scrollHeight - h.clientHeight;
      setProgress(height > 0 ? Math.min(1, scrollTop / height) : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function handleStart() {
    setStarted(true);
    requestAnimationFrame(() => {
      contentRef.current &&
        contentRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  return (
    <div className="app-root">
      <div className="progress-bar" style={{ transform: `scaleX(${progress})` }} />

      <CustomizePanel momName={momName} setMomName={setMomName} />

      <Welcome momName={momName} onStart={handleStart} />

      <div ref={contentRef} className={`rest ${started ? "rest--visible" : ""}`}>
        <Gallery />
        <Letters />
        <Puzzle momName={momName} />
        <Final momName={momName} />
      </div>
    </div>
  );
}
