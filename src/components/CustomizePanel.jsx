import React, { useEffect, useState } from "react";
import { Settings2, X, Check } from "lucide-react";

export default function CustomizePanel({ momName, setMomName }) {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState(momName);

  useEffect(() => setDraft(momName), [momName]);

  return (
    <>
      <button
        type="button"
        className="customize-fab"
        onClick={() => setOpen(true)}
        aria-label="Personalizar site"
        title="Personalizar"
      >
        <Settings2 size={16} />
      </button>

      {open && (
        <div className="customize-overlay" onClick={() => setOpen(false)}>
          <div className="customize-panel" onClick={(e) => e.stopPropagation()}>
            <button
              className="customize-close"
              onClick={() => setOpen(false)}
              aria-label="Fechar"
            >
              <X size={16} />
            </button>
            <h3>Personalizar</h3>
            <label className="customize-label" htmlFor="mom-name-input">
              Nome da mamãe
            </label>
            <input
              id="mom-name-input"
              className="customize-input"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Mãe"
              maxLength={40}
            />
            <p className="customize-hint">
              As fotos do site vêm da pasta <code>public/photos/</code> do
              projeto — troque os arquivos lá para atualizá-las.
            </p>
            <button
              type="button"
              className="btn btn--primary"
              onClick={() => {
                setMomName(draft);
                setOpen(false);
              }}
            >
              <Check size={15} /> Salvar
            </button>
          </div>
        </div>
      )}
    </>
  );
}
