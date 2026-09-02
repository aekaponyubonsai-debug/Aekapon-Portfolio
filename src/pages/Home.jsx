import { Link } from "react-router-dom";
import { projects, featuredIds } from "../data/projects.js";
import { profile } from "../data/about.js";
import { FeaturedCard } from "../components/Pieces.jsx";

function AchIcon({ type }) {
  const common = { width: 30, height: 30, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round", strokeLinejoin: "round" };
  if (type === "trophy")
    return (<svg {...common}><path d="M8 21h8M12 17v4M7 4h10v4a5 5 0 0 1-10 0V4Z"/><path d="M17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3"/></svg>);
  if (type === "star")
    return (<svg {...common}><path d="M12 3l2.5 5.5L20 9.3l-4 4 1 5.7L12 16l-5 3 1-5.7-4-4 5.5-.8L12 3Z"/></svg>);
  // medal
  return (<svg {...common}><circle cx="12" cy="14" r="6"/><path d="M9 8L6 2M15 8l3-6M12 11v3l2 1"/></svg>);
}

export default function Home() {
  const featured = featuredIds.map((id) => projects.find((p) => p.id === id)).filter(Boolean).slice(0, 4);

  return (
    <div className="page">
      {/* Hero */}
      <section className="home-hero">
        <div className="home-hero__inner">
          <h1 className="home-hero__name">{profile.name}</h1>
          <p className="home-hero__lead thai">{profile.tagline}</p>
          <div className="home-hero__actions">
            <Link to="/works" className="btn">ดูผลงานทั้งหมด</Link>
            <div className="scroll-cue" aria-hidden>
              SCROLL DOWN
              <span className="chev">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9l6 6 6-6"/></svg>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Featured on white panel */}
      <div className="home-panel">
        <section id="featured">
          <h2 className="section-title">Featured Projects</h2>
          <div className="featured">
            {featured.map((p) => (<FeaturedCard key={p.id} project={p} />))}
          </div>
        </section>

        {/* Achievements */}
        <section className="achieve">
          <h2 className="section-title">Achievements</h2>
          <div className="achieve__grid">
            {profile.achievements.map((a, i) => (
              <div className="achieve__item" key={i}>
                <span className="achieve__icon"><AchIcon type={a.icon} /></span>
                <span className="achieve__text thai">{a.text}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
