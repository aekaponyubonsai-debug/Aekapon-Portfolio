import ResponsiveImage from "./ResponsiveImage.jsx";
import { Link } from "react-router-dom";
import { groups } from "../data/projects.js";
import { resolveCard } from "../data/resolveImages.js";
import { useLightbox } from "./Lightbox.jsx";

const pad = (n) => String(n).padStart(2, "0");

export function GroupTag({ group }) {
  const g = groups[group];
  return <span className={`tag tag--${group}`}>{g.short}</span>;
}

function cardSrc(project) {
  return resolveCard(project);
}

export function Thumb({ src, group, alt, label }) {
  return (
    <div className={`thumb thumb--${group}`}>
      {src ? (
        <ResponsiveImage src={src} alt={alt || ""} loading="lazy" sizes="(max-width: 700px) 94vw, 960px" />
      ) : (
        <span className="thumb__ph">{label || "Preview"}</span>
      )}
    </div>
  );
}

export function FeaturedCard({ project }) {
  return (
    <Link to={`/work/${project.id}`} className="fcard">
      <div className="fcard__thumb">
        <Thumb src={cardSrc(project)} group={project.group} alt={project.title} label={project.title} />
      </div>
      <div className="fcard__cap">
        <div className="fcard__cap-main">
          <div className="fcard__cap-title">{project.title}</div>
          <div className="fcard__cap-sub thai">{project.featuredCaption || project.blurb}</div>
        </div>
        <span className="fcard__cap-arrow" aria-hidden>→</span>
      </div>
    </Link>
  );
}

export function WorkCard({ project }) {
  return (
    <Link to={`/work/${project.id}`} className="wcard">
      <div className="wcard__thumb">
        <span className="wcard__tag"><GroupTag group={project.group} /></span>
        <Thumb src={cardSrc(project)} group={project.group} alt={project.title} label={project.title} />
      </div>
      <div className="wcard__body">
        <div className="wcard__title">{project.title}</div>
        <div className="wcard__blurb thai">{project.blurb}</div>
        <span className="wcard__more">อ่านเพิ่มเติม →</span>
      </div>
    </Link>
  );
}

// ---- Detail-page image helpers ----

export function Figure({ slot, group = "uxui", ratio = "16 / 10", caption, hint, size, fit = "cover", zoom = true, wrap = false }) {
  const src = slot && slot.src;
  const lb = useLightbox();
  // when wrap=true, don't force an aspect-ratio — let the frame shrink to the image
  const thumbStyle = wrap ? undefined : { aspectRatio: ratio };
  return (
    <figure className="figure">
      <div
        className={"thumb" + (src && zoom ? " thumb--zoom" : "") + (wrap ? " thumb--wrap" : "")}
        style={thumbStyle}
        onClick={src && zoom ? () => lb.open(src, slot.alt || caption) : undefined}
        role={src && zoom ? "button" : undefined}
        tabIndex={src && zoom ? 0 : undefined}
        aria-label={src && zoom ? `Enlarge image: ${slot.alt || caption || slot.file || "Project image"}` : undefined}
        onKeyDown={src && zoom ? (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); lb.open(src, slot.alt || caption); } } : undefined}
      >
        {src ? (
          <ResponsiveImage src={src} alt={slot.alt || caption || ""} loading="lazy" style={{ objectFit: fit }} sizes="(max-width: 700px) 94vw, 960px" />
        ) : (
          <span className="thumb__slot">
            <span className="thumb__slot-file">{(slot && slot.file) || "image"}</span>
            {hint && <span className="thumb__slot-hint">{hint}</span>}
            {size && <span className="thumb__slot-size">📐 {size}</span>}
          </span>
        )}
        {src && zoom && <span className="thumb__zoom" aria-hidden>⤢</span>}
      </div>
      {(caption || (slot && slot.alt)) && (
        <figcaption className="figure__cap thai">{caption || slot.alt}</figcaption>
      )}
    </figure>
  );
}

export function Gallery({ slots = [], group = "uxui" }) {
  if (!slots.length) return null;
  return (
    <div className="gallery">
      {slots.map((s, i) => (
        <div className="gallery__item thumb" key={i} style={{ aspectRatio: "9 / 16" }}>
          {s.src ? <ResponsiveImage src={s.src} alt={s.alt || ""} loading="lazy" sizes="(max-width: 700px) 94vw, 960px" /> : <span className="thumb__ph">{s.file}</span>}
        </div>
      ))}
    </div>
  );
}

// Grid of detail images with standard height + lightbox. `slots` = [{src,file}].
// perRow controls columns; images keep natural ratio, capped to standard height.
export function ImageRow({ slots = [], perRow = 3, group = "uxui", caption, full = false, imgHeight }) {
  if (!slots.length) return null;
  const style = { "--per-row": perRow };
  if (imgHeight) style["--detail-h"] = typeof imgHeight === "number" ? `${imgHeight}px` : imgHeight;
  return (
    <div className="imgrow-wrap">
      <div className={"imgrow" + (full ? " imgrow--full" : "")} style={style}>
        {slots.map((s, i) => (
          <Figure key={i} slot={s} group={group} wrap={full} />
        ))}
      </div>
      {caption && <div className="imgrow__cap thai">{caption}</div>}
    </div>
  );
}

export { pad };
