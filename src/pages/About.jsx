import { profile } from "../data/about.js";
import { pad } from "../components/Pieces.jsx";
import { profilePhoto, toolLogo, certificateImages } from "../data/autoImages.js";

function Ic({ type }) {
  const c = { width: 16, height: 16, viewBox: "0 0 24 24", fill: "currentColor" };
  if (type === "phone") return (<svg {...c}><path d="M6.6 10.8a15.5 15.5 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.24c1.1.37 2.3.57 3.5.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.2.2 2.4.57 3.5a1 1 0 0 1-.25 1l-2.2 2.3Z"/></svg>);
  if (type === "mail") return (<svg {...c}><path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2Zm0 4-8 5-8-5V6l8 5 8-5v2Z"/></svg>);
  if (type === "fb") return (<svg {...c}><path d="M22 12a10 10 0 1 0-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.2c-1.2 0-1.6.8-1.6 1.6V12h2.7l-.4 2.9h-2.3v7A10 10 0 0 0 22 12Z"/></svg>);
  if (type === "in") return (<svg {...c}><path d="M20.5 2h-17A1.5 1.5 0 0 0 2 3.5v17A1.5 1.5 0 0 0 3.5 22h17a1.5 1.5 0 0 0 1.5-1.5v-17A1.5 1.5 0 0 0 20.5 2ZM8 19H5v-9h3v9Zm-1.5-10.3a1.75 1.75 0 1 1 0-3.5 1.75 1.75 0 0 1 0 3.5ZM19 19h-3v-4.7c0-1.1 0-2.6-1.6-2.6S12.6 13 12.6 14.2V19h-3v-9h2.9v1.2h.1a3.2 3.2 0 0 1 2.9-1.6c3.1 0 3.7 2 3.7 4.7V19Z"/></svg>);
  return (<svg {...c}><path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5.5Z"/></svg>);
}

export default function About() {
  let s = 0;
  const no = () => pad(++s);
  const initials = profile.name.split(" ").map((w) => w[0]).join("").slice(0, 2);
  const photo = profile.photo || profilePhoto();
  const certs = certificateImages();

  return (
    <div className="about">
      {/* Top banner */}
      <section className="about__top">
        <div className="about__topgrid">
          <div className="about__photo">
            {photo ? <img src={photo} alt={profile.name} /> : initials}
          </div>
          <div>
            <h1 className="about__name">{profile.name} <span style={{ color: "var(--ink-faint)", fontWeight: 700 }}>({profile.nickname})</span></h1>
            <div className="about__role">{profile.role}</div>
            <p className="about__tagline thai">{profile.summary}</p>
          </div>
        </div>
      </section>

      <div className="about__grid">
        {/* Sidebar */}
        <aside className="about__aside">
          <div className="rescard">
            <h3>Contact</h3>
            <ul className="contact-list">
              <li><span className="ic"><Ic type="fb" /></span><a href={profile.contact.facebookUrl} target="_blank" rel="noreferrer" className="contact-link">{profile.contact.facebook}</a></li>
              <li><span className="ic"><Ic type="phone" /></span>{profile.contact.phone}</li>
              <li><span className="ic"><Ic type="mail" /></span><a href={`mailto:${profile.contact.email}`} className="contact-link">{profile.contact.email}</a></li>
              <li><span className="ic"><Ic type="in" /></span><a href={profile.contact.linkedinUrl} target="_blank" rel="noreferrer" className="contact-link">{profile.contact.linkedin}</a></li>
              <li><span className="ic"><Ic type="pin" /></span><span className="thai">{profile.contact.location}</span></li>
            </ul>
          </div>

          <div className="rescard">
            <h3>Education</h3>
            {profile.education.map((e, i) => (
              <div className="edu-item" key={i}>
                <div className="edu-period">{e.period}</div>
                <div className="edu-school thai">{e.school}</div>
                <div className="edu-detail thai">{e.detail}</div>
                <div className="edu-gpax">{e.gpax}</div>
              </div>
            ))}
          </div>

          <div className="rescard">
            <h3>Skills</h3>
            {profile.skills.map((sk) => (
              <div className="skillblock" key={sk.title}>
                <h4>{sk.title}</h4>
                <div className="skillchips">
                  {sk.items.map((it) => (<span key={it}>{it}</span>))}
                </div>
              </div>
            ))}
          </div>

          <div className="rescard">
            <h3>Tools</h3>
            <div className="tool-row">
              {profile.tools.map((t) => {
                const label = typeof t === "string" ? t : t.label;
                const logo = typeof t === "string" ? "" : toolLogo(t.logo);
                return logo ? (
                  <span className="tool-logo" key={label} title={label}>
                    <img src={logo} alt={label} />
                  </span>
                ) : (
                  <span className="tool-mono" key={label}>{label}</span>
                );
              })}
            </div>
          </div>
        </aside>

        {/* Main column */}
        <main className="about__main">
          <section className="res-section">
            <div className="res-head"><span className="no">{no()}</span><h2>Work Experience</h2></div>
            {profile.workExperience.map((w, i) => (
              <div className="exp-item" key={i}>
                <div className="exp-year">{w.year}</div>
                <div className="exp-title thai">{w.title}</div>
                <div className="exp-org thai">{w.org}</div>
                <span className="exp-pos thai">{w.position}</span>
                <p className="exp-detail thai">{w.detail}</p>
              </div>
            ))}
          </section>

          <section className="res-section">
            <div className="res-head"><span className="no">{no()}</span><h2>Extracurricular &amp; Awards</h2></div>
            {profile.activities.map((g) => (
              <div className="act-group" key={g.year}>
                <span className="act-year">{g.year}</span>
                <ul className="act-list">
                  {g.items.map((it, i) => (<li className="thai" key={i}>{it}</li>))}
                </ul>
              </div>
            ))}
          </section>

          <section className="res-section">
            <div className="res-head"><span className="no">{no()}</span><h2>Certificates</h2></div>
            <div className="cert-grid">
              {profile.certificates.map((c, i) => {
                const img = c.img || certs[i] || "";
                return (
                  <div className="cert" key={i}>
                    <div className="cert__img">
                      <span className={`cert__badge cert__badge--${c.tone}`}>{c.tone === "gold" ? "Gold" : "Award"}</span>
                      {img ? <img src={img} alt={c.title} loading="lazy" /> : <span className="thumb__ph">Certificate</span>}
                    </div>
                    <div className="cert__body">
                      <div className="cert__title thai">{c.title}</div>
                      <div className="cert__org thai">{c.org}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
