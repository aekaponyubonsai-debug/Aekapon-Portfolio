import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="page">
      <div className="nf">
        <span className="eyebrow">Error / 404</span>
        <h1>Page not found</h1>
        <p className="thai" style={{ color: "var(--ink-soft)", marginTop: "1rem" }}>
          ไม่พบหน้านี้ ลองกลับไปดูผลงานทั้งหมด
        </p>
        <p style={{ marginTop: "1.5rem" }}>
          <Link to="/works" className="btn">→ ดูผลงานทั้งหมด</Link>
        </p>
      </div>
    </div>
  );
}
