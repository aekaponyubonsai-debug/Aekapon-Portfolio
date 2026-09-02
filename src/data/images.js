// ============================================================
// Per-project detail imagery.
//
// Each project id maps to sections, each holding image slots that
// mirror the original design. A slot with a `src` shows that image;
// an empty slot renders a labeled placeholder frame you can fill later.
//
// TO SELF-HOST (recommended before retiring the old site):
//   1. Download each image (right-click > Save, or from Figma export).
//   2. Put it in  public/images/<id>/  using the `file` name.
//   3. Replace the long URL in `src` with  /images/<id>/<file>
//      e.g. src: "/images/dine/journey-map.png"
//
// Only DINE is fully mapped as a reference. Other projects have their
// slot COUNT set up (from the old site) with empty src -> placeholders.
// Paste URLs or local paths into the empty strings as you collect them.
// ============================================================

const OLD = "https://chili-port-06775381.figma.site/_assets/v11";

// Helper to keep the file compact.
const img = (src, file, alt) => ({ src: src || "", file, alt: alt || "" });

export const projectImages = {
  dine: {
    hero: [
      img("", "hero-1.png", "DINE hero background"),
      img("", "hero-2.png", "DINE app preview"),
    ],
    research: [
      img("", "journey-map.png", "User Journey Map ของลูกค้า"),
    ],
    solution: [
      img("", "flowchart.png", "แผนผัง Flowchart ที่ออกแบบขึ้นใหม่"),
    ],
    gallery: [
      img("", "ui-1.png", "DINE UI 1"),
      img("", "ui-2.png", "DINE UI 2"),
      img("", "ui-3.png", "DINE UI 3"),
      img("", "ui-4.png", "DINE UI 4"),
      img("", "ui-5.png", "DINE UI 5"),
    ],
  },

  // ---- The rest: placeholder slots (fill src later) ----
  // Sensible defaults: a hero image + a small gallery. Adjust counts freely.
};

const DEFAULT_SLOTS = {
  hero: [img("", "hero.png", "")],
  gallery: [img("", "img-1.png", ""), img("", "img-2.png", ""), img("", "img-3.png", "")],
};

export function getProjectImages(id) {
  return projectImages[id] || DEFAULT_SLOTS;
}

export function getSection(id, section) {
  const p = projectImages[id] || DEFAULT_SLOTS;
  return p[section] || [];
}
