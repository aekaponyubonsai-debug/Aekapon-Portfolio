import { useState } from "react";
import { projects, groups } from "../data/projects.js";
import { WorkCard } from "../components/Pieces.jsx";

export default function Works() {
  const [filter, setFilter] = useState("all");

  const byOrder = (a, b) => (a.sortIndex ?? 999) - (b.sortIndex ?? 999);
  const uxui = projects.filter((p) => p.group === "uxui").sort(byOrder);
  const media = projects.filter((p) => p.group === "media").sort(byOrder);

  const showUx = filter === "all" || filter === "uxui";
  const showMedia = filter === "all" || filter === "media";

  return (
    <div className="page">
      <header className="works-head">
        <h1>Works</h1>
        <p className="thai">
          รวบรวมผลงานทั้งด้าน UX/UI ที่ผสานการวิจัยเข้ากับการออกแบบ และงาน Creative Media
          ที่ครอบคลุมตั้งแต่แอนิเมชัน วิดีโอ ไปจนถึงอีเวนต์
        </p>
      </header>

      <div className="filter-bar" role="tablist" aria-label="Filter by group">
        {[["all", "All"], ["uxui", groups.uxui.label], ["media", groups.media.label]].map(([k, label]) => (
          <button
            key={k}
            className={"filter-pill" + (filter === k ? " is-active" : "")}
            onClick={() => setFilter(k)}
            role="tab"
            aria-selected={filter === k}
          >
            {label}
          </button>
        ))}
      </div>

      {showUx && (
        <>
          <h2 className="group-label">UX/UI</h2>
          <div className="work-grid">
            {uxui.map((p) => (<WorkCard key={p.id} project={p} />))}
          </div>
        </>
      )}

      {showMedia && (
        <>
          <h2 className="group-label" style={{ marginTop: "3.5rem" }}>Creative Media</h2>
          <div className="work-grid">
            {media.map((p) => (<WorkCard key={p.id} project={p} />))}
          </div>
        </>
      )}
    </div>
  );
}
