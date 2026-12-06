import { useState } from "react";

// Keep the source URL intact for the full-resolution viewer. Only the
// rendered preview is transformed; local development and unsupported
// formats fall back to the source. No third-party image hosts are used.
const widths = [480, 960, 1440, 1920];
function localRaster(src) {
  if (!src || !import.meta.env.PROD || typeof window === "undefined") return null;
  try {
    const u = new URL(src, document.baseURI);
    if (u.origin !== window.location.origin || u.search || u.hash) return null;
    if (!/^\/(assets|portfolio-v2)\//.test(u.pathname) || !/\.(png|jpe?g|webp)$/i.test(u.pathname)) return null;
    return u.pathname;
  } catch { return null; }
}
function previewUrl(path, width, quality) {
  return "/_vercel/image?url=" + encodeURIComponent(path) + "&w=" + width + "&q=" + quality;
}
export default function ResponsiveImage({ src, sizes = "(max-width: 700px) 100vw, 960px", maxWidth = 1920, quality = 95, loading = "lazy", decoding = "async", onError, ...props }) {
  const [failedSrc, setFailedSrc] = useState(null);
  const path = failedSrc === src ? null : localRaster(src);
  const candidates = widths.filter(w => w <= maxWidth);
  const enabled = path && candidates.length > 0;
  return <img {...props}
    data-full-src={src}
    loading={loading}
    decoding={decoding}
    srcSet={enabled ? candidates.map(w => previewUrl(path,w,quality)+" "+w+"w").join(", ") : undefined}
    sizes={enabled ? sizes : undefined}
    src={enabled ? previewUrl(path,candidates[Math.min(1,candidates.length-1)],quality) : src}
    onError={e => { if (enabled) { setFailedSrc(src); } else { onError?.(e); } }}
  />;
}
