import { useState, useEffect, createContext, useContext, useCallback } from "react";

const LightboxCtx = createContext(null);

// Wrap the app (or a page) with <LightboxProvider> and call useLightbox().open(src, alt)
export function LightboxProvider({ children }) {
  const [img, setImg] = useState(null); // { src, alt }

  const open = useCallback((src, alt) => { if (src) setImg({ src, alt: alt || "" }); }, []);
  const close = useCallback(() => setImg(null), []);

  useEffect(() => {
    if (!img) return;
    const onKey = (e) => { if (e.key === "Escape") close(); };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [img, close]);

  return (
    <LightboxCtx.Provider value={{ open, close }}>
      {children}
      {img && (
        <div className="lightbox" onClick={close} role="dialog" aria-modal="true">
          <button className="lightbox__close" onClick={close} aria-label="ปิด">✕</button>
          <img
            className="lightbox__img"
            src={img.src}
            alt={img.alt}
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </LightboxCtx.Provider>
  );
}

export function useLightbox() {
  return useContext(LightboxCtx) || { open: () => {}, close: () => {} };
}
