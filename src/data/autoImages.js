// ============================================================
// AUTO-DISCOVERY image system (structure "A").
//
//   src/assets/covers/<id>.<ext>   -> cover image (Home + Works cards)
//   src/assets/works/<id>/*        -> detail-page images (any safe filename)
//
// Drop files in and they appear — no code edits. Detail images sort by
// filename; the first becomes the hero, the rest the gallery. Filename
// keywords route to sections: hero / research|journey / solution|flow.
//
// IMPORTANT: image filenames must use only letters, numbers, - _ . and
// spaces. Avoid " and # (they break Vite). Run rename-images.bat to auto-fix.
// ============================================================

let coverMods = {};
let workMods = {};
let profileMods = {};
let toolMods = {};
let certMods = {};
try {
  coverMods = import.meta.glob(
    "../assets/covers/*.{png,jpg,jpeg,webp,gif,svg,PNG,JPG,JPEG,WEBP}",
    { eager: true, import: "default" }
  );
  workMods = import.meta.glob(
    "../assets/works/**/*.{png,jpg,jpeg,webp,gif,svg,PNG,JPG,JPEG,WEBP}",
    { eager: true, import: "default" }
  );
  profileMods = import.meta.glob(
    "../assets/profile/*.{png,jpg,jpeg,webp,gif,svg,PNG,JPG,JPEG,WEBP}",
    { eager: true, import: "default" }
  );
  toolMods = import.meta.glob(
    "../assets/tools/*.{png,jpg,jpeg,webp,gif,svg,PNG,JPG,JPEG,WEBP}",
    { eager: true, import: "default" }
  );
  certMods = import.meta.glob(
    "../assets/certificates/*.{png,jpg,jpeg,webp,gif,svg,PNG,JPG,JPEG,WEBP}",
    { eager: true, import: "default" }
  );
} catch (e) {
  coverMods = {};
  workMods = {};
  profileMods = {};
  toolMods = {};
  certMods = {};
}

const covers = {};
for (const path in coverMods) {
  const m = path.match(/covers\/(.+)\.[^/.]+$/);
  if (m) covers[m[1]] = coverMods[path];
}

const byProject = {};
for (const path in workMods) {
  const m = path.match(/works\/([^/]+)\/(.+)$/);
  if (!m) continue;
  const [, id, file] = m;
  if (file.includes("/")) continue; // skip subfolders like sponsors/
  (byProject[id] ||= []).push({ file, src: workMods[path] });
}
for (const id in byProject) {
  byProject[id].sort((a, b) => a.file.localeCompare(b.file, undefined, { numeric: true }));
}

const hint = (file, ...keys) => keys.some((k) => file.toLowerCase().includes(k));

// Public API -------------------------------------------------

export function coverImage(id) {
  return covers[id] || "";
}

export function hasDetailImages(id) {
  return !!(byProject[id] && byProject[id].length);
}

// Returns { hero:[], research:[], solution:[], gallery:[] }
export function detailImages(id) {
  const list = (byProject[id] || []).filter((x) => !hint(x.file, "card"));
  const out = { hero: [], research: [], solution: [], gallery: [] };
  const rest = [];
  for (const item of list) {
    const slot = { src: item.src, file: item.file, alt: "" };
    if (hint(item.file, "hero")) out.hero.push(slot);
    else if (hint(item.file, "research", "journey", "insight")) out.research.push(slot);
    else if (hint(item.file, "solution", "flow", "flowchart")) out.solution.push(slot);
    else rest.push(slot);
  }
  if (!out.hero.length && rest.length) out.hero.push(rest.shift());
  out.gallery.push(...rest);
  return out;
}

export function allDetail(id) {
  return byProject[id] || [];
}

// Resolve a list of filenames (e.g. ["03.png","04.png"]) to their src URLs.
// Returns array of { src, file } — src is "" if the file isn't present yet.
export function imagesByFiles(id, files) {
  const list = byProject[id] || [];
  const map = {};
  for (const it of list) map[it.file.toLowerCase()] = it.src;
  return (files || []).map((f) => ({ file: f, src: map[String(f).toLowerCase()] || "" }));
}

// --- Sponsors: images in works/<id>/sponsors/ (sorted by filename) ---
const sponsorsByProject = {};
for (const path in workMods) {
  const m = path.match(/works\/([^/]+)\/sponsors\/(.+)$/);
  if (!m) continue;
  const [, id, file] = m;
  (sponsorsByProject[id] ||= []).push({ file, src: workMods[path] });
}
for (const id in sponsorsByProject) {
  sponsorsByProject[id].sort((a, b) => a.file.localeCompare(b.file, undefined, { numeric: true }));
}
export function sponsorImages(id) {
  return (sponsorsByProject[id] || []).map((x) => x.src);
}

// --- Profile photo: first image in assets/profile/ ---
export function profilePhoto() {
  const vals = Object.values(profileMods);
  return vals.length ? vals[0] : "";
}

// --- Tool logos: assets/tools/<name>.png  ->  { name: url } ---
const toolLogos = {};
for (const path in toolMods) {
  const m = path.match(/tools\/(.+)\.[^/.]+$/);
  if (m) toolLogos[m[1].toLowerCase()] = toolMods[path];
}
export function toolLogo(name) {
  return toolLogos[String(name).toLowerCase()] || "";
}

// --- Certificates: assets/certificates/*.png sorted by name ---
export function certificateImages() {
  return Object.keys(certMods)
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
    .map((p) => certMods[p]);
}
