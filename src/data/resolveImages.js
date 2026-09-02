// Unified resolver.
//   Card image  : local override > covers/<id> > legacy thumb > placeholder
//   Detail image: auto works/<id>/ > legacy images.js manifest > placeholder

import { coverImage, detailImages, hasDetailImages } from "./autoImages.js";
import { getSection } from "./images.js";
import { cardOverrides } from "./card_overrides.js";

export function resolveCard(project) {
  if (cardOverrides[project.id]) return cardOverrides[project.id];
  const cover = coverImage(project.id);
  if (cover) return cover;
  return project.thumb || "";
}

export function resolveSection(id, section) {
  if (hasDetailImages(id)) {
    const d = detailImages(id);
    if (d[section] && d[section].length) return d[section];
  }
  return getSection(id, section);
}
