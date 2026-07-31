import React from "react";

export default function SectionEyebrow({ children }) {
  return (
    <div className="eyebrow">
      <span className="eyebrow-line" />
      <span>{children}</span>
      <span className="eyebrow-line" />
    </div>
  );
}
