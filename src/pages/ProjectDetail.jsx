import ResponsiveImage from "../components/ResponsiveImage.jsx";
import { useParams, Link } from "react-router-dom";
import { projects, groups, displayIndex, totalProjects, neighbors } from "../data/projects.js";
import { GroupTag, Figure, Gallery, ImageRow, pad } from "../components/Pieces.jsx";
import { resolveSection } from "../data/resolveImages.js";
import { sponsorImages, imagesByFiles } from "../data/autoImages.js";
import NotFound from "./NotFound.jsx";

// Renders a list of {h, t} as bullets with a bold heading, or a plain
// paragraph when there's a single unlabeled item.
function BulletList({ items, fallback }) {
  if (!items || !items.length) {
    return <p className="col__text thai">{fallback}</p>;
  }
  // single unlabeled item -> plain paragraph (no bullet)
  if (items.length === 1 && !items[0].h) {
    return <p className="col__text thai">{items[0].t}</p>;
  }
  return (
    <ul className="ctx-list">
      {items.map((it, i) => (
        <li key={i} className="ctx-item">
          {it.h && <span className="ctx-item__h">{it.h}</span>}
          <span className="ctx-item__t thai">{it.t}</span>
        </li>
      ))}
    </ul>
  );
}

function Steps({ items, id, group }) {
  return (
    <div className="steps">
      {items.map((it, i) => (
        <div key={i}>
          {it.imagesBefore && it.imagesBefore.length > 0 && (
            <ImageRow
              slots={imagesByFiles(id, it.imagesBefore)}
              perRow={it.imagesBefore.length}
              group={group}
              full
              caption={it.imagesCaption}
              imgHeight={280}
            />
          )}
          <div className="step">
            <span className="step__no">{pad(i + 1)}</span>
            <div>
              <div className="step__h">{it.h}</div>
              {it.t && (
                <div className="step__t thai">
                  {it.t.split("\n").map((line, k) => (
                    <span key={k} className={line.trim().startsWith("-") ? "step__sub-dash" : undefined}>
                      {line}
                    </span>
                  ))}
                </div>
              )}
              {it.items && it.items.length > 0 && (
                <ol className="step__list">
                  {it.items.map((sub, j) => (
                    <li key={j} className="thai">
                      {sub.split("\n").map((line, k) => (
                        <span key={k} className={line.trim().startsWith("-") ? "step__sub-dash" : undefined}>
                          {line}
                        </span>
                      ))}
                    </li>
                  ))}
                </ol>
              )}
              {/* nested sub-points, each can have its own images before it */}
              {it.subs && it.subs.length > 0 && (
                <ol className="step__subs">
                  {it.subs.map((sub, j) => (
                    <li key={j} className="step__sub">
                      {sub.imagesBefore && sub.imagesBefore.length > 0 && (
                        <ImageRow
                          slots={imagesByFiles(id, sub.imagesBefore)}
                          perRow={sub.imagesBefore.length}
                          group={group}
                          full
                          caption={sub.imagesCaption}
                          imgHeight={sub.imgHeight || 300}
                        />
                      )}
                      <div className="step__sub-text thai">
                        {sub.t.split("\n").map((line, k) => (
                          <span key={k} className={line.trim().startsWith("-") ? "step__sub-dash" : undefined}>
                            {line}
                          </span>
                        ))}
                      </div>
                    </li>
                  ))}
                </ol>
              )}
              {/* image-left / text-right sub-points (e.g. LOSTORY Key Interface) */}
              {it.subsLR && it.subsLR.length > 0 && (
                <ol className="step__subs step__subs--lr">
                  {it.subsLR.map((sub, j) => (
                    <li key={j} className="step__lr">
                      <div className="step__lr-img">
                        <ImageRow
                          slots={imagesByFiles(id, sub.imagesLeft)}
                          perRow={sub.imagesLeft.length}
                          group={group}
                          full
                          imgHeight={sub.imgHeight || 300}
                        />
                      </div>
                      <div className="step__lr-text">
                        {sub.h && <div className="step__h">{sub.h}</div>}
                        <div className="step__sub-text thai">
                          {sub.t.split("\n").map((line, k) => (
                            <span key={k} className={line.trim().startsWith("-") ? "step__sub-dash" : undefined}>
                              {line}
                            </span>
                          ))}
                        </div>
                      </div>
                    </li>
                  ))}
                </ol>
              )}
              {/* images AFTER this step's text (single/row + optional extra row + caption) */}
              {it.imagesAfter && it.imagesAfter.length > 0 && (
                <div className="step__after">
                  <ImageRow
                    slots={imagesByFiles(id, it.imagesAfter)}
                    perRow={it.imagesAfter.length}
                    group={group}
                    full
                    caption={it.imagesAfterRow ? undefined : it.imagesAfterCaption}
                    imgHeight={it.imagesAfterHeight || 320}
                  />
                  {it.imagesAfterRow && it.imagesAfterRow.length > 0 && (
                    <ImageRow
                      slots={imagesByFiles(id, it.imagesAfterRow)}
                      perRow={it.imagesAfterRow.length}
                      group={group}
                      full
                      caption={it.imagesAfterCaption}
                      imgHeight={it.imagesAfterRowHeight || 260}
                    />
                  )}
                </div>
              )}
              {/* list of individually-captioned images after this step */}
              {it.imagesAfterList && it.imagesAfterList.length > 0 && (
                <div className="step__after">
                  {it.imagesAfterList.map((im, k) => {
                    const slot = imagesByFiles(id, [im.file])[0];
                    return (
                      <div className="imgrow-wrap" key={k}>
                        <div className="imgrow imgrow--full" style={{ "--per-row": 2, "--detail-h": `${im.height || 340}px` }}>
                          <Figure slot={slot} group={group} wrap />
                        </div>
                        {im.caption && <div className="imgrow__cap thai">{im.caption}</div>}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function ProjectDetail() {
  const { id } = useParams();
  const idx = projects.findIndex((p) => p.id === id);
  if (idx === -1) return <NotFound />;

  const p = projects[idx];
  const { prev, next } = neighbors(id);          // ตามลำดับที่เรียง (auto)
  const curIndex = displayIndex(id);             // เลขลำดับปัจจุบัน (auto)
  const solutionLabel = p.solutionLabelOverride || (p.group === "media" ? "Production Pipeline & Solutions" : "Design Solution");

  const heroImgs = resolveSection(id, "hero");
  const researchImgs = resolveSection(id, "research");
  const solutionImgs = resolveSection(id, "solution");
  const galleryImgs = resolveSection(id, "gallery");

  const hero = p.hero || null;
  const sponsorList = sponsorImages(id);
  const layout = p.detailLayout || null;
  const prodImages = layout && layout.production ? imagesByFiles(id, layout.production.images) : [];
  const outcomeImages = layout && layout.outcome ? imagesByFiles(id, layout.outcome.images) : [];
  const researchLayoutImgs = layout && layout.research ? imagesByFiles(id, layout.research.images) : [];
  const solutionTopImgs = layout && layout.solutionTop ? imagesByFiles(id, layout.solutionTop.images) : [];
  const heroStyle = hero
    ? {
        background:
          hero.gradientType === "radial"
            ? `radial-gradient(circle at ${hero.gradientCenter || "50% 100%"}, ${hero.gradient.join(", ")})`
            : `linear-gradient(${hero.gradientAngle || "135deg"}, ${hero.gradient.join(", ")})`,
      }
    : undefined;
  const heroInkClass = hero && hero.ink === "light" ? " detail__herowrap--light" : "";
  const heroBare = hero && Array.isArray(hero.images) && hero.images[0] && hero.images[0].bare;
  // hero.images can be a number (legacy) or an array of {file, ratio, fit, bare}
  const heroImageConfigs =
    hero && Array.isArray(hero.images)
      ? hero.images
      : Array.from({ length: hero ? (hero.images || heroImgs.length || 1) : heroImgs.length || 1 }).map((_, i) => ({
          file: `0${i + 1}-hero.png`,
          ratio: heroImgs.length > 1 ? "4/3" : "16/9",
          fit: "cover",
        }));
  const heroCount = heroImageConfigs.length;

  let n = 0;
  const no = () => pad(++n);

  return (
    <article className="detail page">
      <Link to="/works" className="detail__back">← กลับไปหน้าผลงาน</Link>

      {/* HERO — gradient band with text; images straddle the boundary below */}
      <div
        className={"detail__herowrap" + heroInkClass + (hero && hero.imagePosition === "side" ? " detail__herowrap--side" : "")}
        style={hero && hero.heroHeight ? { "--hero-h": `${hero.heroHeight}px` } : undefined}
      >
        <div className="detail__heroband" style={heroStyle}>
          <div className="detail__heroinner">
            <header className="detail__hero">
              <div className="detail__eyebrow">
                <span className="detail__index">{pad(curIndex)} / {totalProjects}</span>
                <GroupTag group={p.group} />
                <span className="eyebrow">{groups[p.group].label}</span>
              </div>
              <h1 className="detail__title">{p.title}</h1>
              {p.subtitle && <p className="detail__subtitle thai">{p.subtitle}</p>}
              {p.tagline && <p className="detail__tagline">{p.tagline}</p>}
              {p.award && <span className="detail__award thai">🏆 {p.award}</span>}
              <div className="chips">
                {p.skills.map((s) => (<span className="chip" key={s}>{s}</span>))}
              </div>
              {hero && hero.links && hero.links.length > 0 && (
                <div className="detail__links">
                  {hero.links.map((lk, i) => (
                    <a key={i} href={lk.url || "#"} target="_blank" rel="noreferrer"
                       className={"detail__link detail__link--" + (lk.type || "web")}>
                      {lk.type === "facebook" && (
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M22 12a10 10 0 1 0-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.2c-1.2 0-1.6.8-1.6 1.6V12h2.7l-.4 2.9h-2.3v7A10 10 0 0 0 22 12Z"/></svg>
                      )}
                      <span>{lk.label}</span>
                      {lk.type === "pdf" && <span className="detail__link-ext">↗</span>}
                    </a>
                  ))}
                </div>
              )}
            </header>
            {/* side image: bare PNG to the right of the text, inside the gradient */}
            {hero && hero.imagePosition === "side" && (
              <div className="detail__heroside">
                {heroImgs[0] && heroImgs[0].src ? (
                  <ResponsiveImage className="hero-side-img" src={heroImgs[0].src} alt={p.title} loading="eager" fetchPriority="high" sizes="(max-width: 700px) 94vw, 960px" />
                ) : (
                  <div className="hero-bare-slot">
                    <span className="thumb__slot-file">{heroImageConfigs[0].file}</span>
                    <span className="thumb__slot-hint">ภาพ Hero (พื้นหลังโปร่งใส ไม่มีกรอบ)</span>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Images straddling gradient/white boundary (only when NOT side-positioned) */}
        {!(hero && hero.imagePosition === "side") && (
        <div className={"detail__cover" + (heroBare ? " detail__cover--bare" : "")}>
          {heroBare ? (
            heroImgs[0] && heroImgs[0].src ? (
              <ResponsiveImage className="hero-bare-img" src={heroImgs[0].src} alt={p.title} loading="eager" fetchPriority="high" sizes="(max-width: 700px) 94vw, 960px" />
            ) : (
              <div className="hero-bare-slot">
                <span className="thumb__slot-file">{heroImageConfigs[0].file}</span>
                <span className="thumb__slot-hint">ภาพ Hero (พื้นหลังโปร่งใส ไม่มีกรอบ)</span>
              </div>
            )
          ) : heroCount > 1 ? (
            <div className="hero-imgs">
              {heroImageConfigs.map((cfg, i) => (
                <Figure
                  key={i}
                  slot={heroImgs[i] || { src: "", file: cfg.file || `0${i + 1}-hero.png` }}
                  group={p.group}
                  wrap
                  hint={`ภาพ Hero ที่ ${i + 1}`}
                  size={cfg.size || "1200 x 900 px"}
                />
              ))}
            </div>
          ) : (
            <Figure
              slot={heroImgs[0] || { src: p.thumb, file: (heroImageConfigs[0] && heroImageConfigs[0].file) || "01-hero.png" }}
              group={p.group}
              wrap
              hint="ภาพ Hero หลัก"
              size={(heroImageConfigs[0] && heroImageConfigs[0].size) || "1600 x 900 px"}
            />
          )}
        </div>
        )}
      </div>

      {/* Sponsors strip (if configured) */}
      {hero && hero.sponsors && (
        <section className="sponsors" style={hero.sponsorsBg ? { background: hero.sponsorsBg } : undefined}>
          <div className="sponsors__title">⭐ SPONSORS</div>
          <div className="sponsors__row" style={hero.sponsorsPerRow ? { gridTemplateColumns: `repeat(${hero.sponsorsPerRow}, 1fr)` } : undefined}>
            {(sponsorList.length ? sponsorList : Array.from({ length: hero.sponsorsPerRow || 6 })).map((src, i) => (
              <div className="sponsors__logo" key={i}>
                {src ? <ResponsiveImage src={src} alt={`sponsor ${i + 1}`} maxWidth={960} sizes="(max-width: 700px) 40vw, 320px" /> : null}
              </div>
            ))}
          </div>
        </section>
      )}

      {!p.hideMeta && (
        <dl className="meta-grid">
          {Object.entries(p.meta).map(([k, v]) => (
            <div className="meta-cell" key={k}>
              <dt>{k}</dt>
              <dd className="thai">{v}</dd>
            </div>
          ))}
        </dl>
      )}

      <div className="detail__body">
        <section className="block">
          <div className="block__head"><span className="block__no">{no()}</span><h2 className="block__title">Context &amp; My Role</h2></div>
          <div className="two-col">
            <div className="panel">
              <div className="col__label">The Challenge</div>
              <BulletList items={p.challengeList} fallback={p.challenge} />
            </div>
            <div className="panel">
              <div className="col__label">My Role — {p.role}</div>
              <BulletList items={p.roleList} fallback={p.role_detail} />
            </div>
          </div>
        </section>

        {p.research?.length > 0 && (
          <section className="block">
            <div className="block__head"><span className="block__no">{no()}</span><h2 className="block__title">{p.researchTitle || "Research & Analysis"}</h2></div>
            {layout && layout.research && layout.research.layout === "text-left-image-right" ? (
              <div className="research-split">
                <div className="research-split__text"><Steps items={p.research} id={id} group={p.group} /></div>
                <div className="research-split__img">
                  {researchLayoutImgs.map((s, i) => (
                    <Figure key={i} slot={s} group={p.group} wrap caption={layout.research.caption} />
                  ))}
                </div>
              </div>
            ) : (
              <>
                {layout && layout.research && layout.research.position === "before" && (
                  <div className="imgrow-wrap">
                    <div className="imgrow imgrow--full" style={{ "--per-row": 2, "--detail-h": `${layout.research.maxHeight || 360}px` }}>
                      {researchLayoutImgs.map((s, i) => (<Figure key={i} slot={s} group={p.group} wrap />))}
                    </div>
                    {layout.research.caption && <div className="imgrow__cap thai">{layout.research.caption}</div>}
                  </div>
                )}
                {!layout && researchImgs.map((s, i) => (<Figure key={i} slot={s} group={p.group} ratio="16 / 9" />))}
                <Steps items={p.research} id={id} group={p.group} />
              </>
            )}
          </section>
        )}

        {p.solution?.length > 0 && (
          <section className="block">
            <div className="block__head"><span className="block__no">{no()}</span><h2 className="block__title">{solutionLabel}</h2></div>
            {layout && layout.productionFlow && layout.productionFlow.map((g, i) => {
              const slots = imagesByFiles(id, g.files);
              const per = g.perRow || (g.files.length > 1 ? g.files.length : 2);
              const multiRow = g.files.length > per; // needs wrapping into rows
              return (
                <div className="imgrow-wrap" key={"pf" + i}>
                  {multiRow ? (
                    <div className="imgrow" style={{ "--per-row": per, ...(g.height ? { "--detail-h": `${g.height}px` } : {}) }}>
                      {slots.map((s, j) => (<Figure key={j} slot={s} group={p.group} />))}
                    </div>
                  ) : (
                    <div className="imgrow imgrow--full" style={{ "--per-row": per, "--detail-h": `${g.height || (per >= 4 ? 240 : per === 3 ? 280 : 340)}px` }}>
                      {slots.map((s, j) => (<Figure key={j} slot={s} group={p.group} wrap />))}
                    </div>
                  )}
                  {g.caption && <div className="imgrow__cap thai">{g.caption}</div>}
                  {g.link && (
                    <div className="imgrow__link">
                      <a href={g.link.url} target="_blank" rel="noreferrer" className="detail__link detail__link--pdf">
                        <span>{g.link.label}</span><span className="detail__link-ext">↗</span>
                      </a>
                    </div>
                  )}
                </div>
              );
            })}
            {layout && layout.solutionImages && layout.solutionImages.map((im, i) => {
              const files = im.files || [im.file];
              const slots = imagesByFiles(id, files);
              return (
                <div className="imgrow-wrap" key={i}>
                  <div className="imgrow imgrow--full" style={{ "--per-row": files.length > 1 ? files.length : 2, "--detail-h": `${im.height || 340}px` }}>
                    {slots.map((s, j) => (<Figure key={j} slot={s} group={p.group} wrap />))}
                  </div>
                  {im.caption && <div className="imgrow__cap thai">{im.caption}</div>}
                </div>
              );
            })}
            {layout && layout.solutionTop && (
              layout.solutionTop.maxHeight ? (
                <div className="imgrow-wrap">
                  <div className="imgrow imgrow--full" style={{ "--per-row": 2, "--detail-h": `${layout.solutionTop.maxHeight}px` }}>
                    {solutionTopImgs.map((s, i) => (<Figure key={i} slot={s} group={p.group} wrap />))}
                  </div>
                  {layout.solutionTop.caption && <div className="imgrow__cap thai">{layout.solutionTop.caption}</div>}
                </div>
              ) : (
                <ImageRow slots={solutionTopImgs} perRow={layout.solutionTop.perRow || 1} group={p.group} caption={layout.solutionTop.caption} full={layout.solutionTop.full} />
              )
            )}
            {layout && layout.production ? (
              <>
                {layout.production.position !== "after" && (
                  <ImageRow slots={prodImages} perRow={layout.production.perRow || 3} group={p.group} caption={layout.production.caption} full={layout.production.full} imgHeight={layout.production.imgHeight} />
                )}
                <Steps items={p.solution} id={id} group={p.group} />
                {layout.production.position === "after" && (
                  <ImageRow slots={prodImages} perRow={layout.production.perRow || 3} group={p.group} caption={layout.production.caption} full={layout.production.full} imgHeight={layout.production.imgHeight} />
                )}
              </>
            ) : (
              <>
                {!layout && solutionImgs.map((s, i) => (<Figure key={i} slot={s} group={p.group} ratio="16 / 9" />))}
                <Steps items={p.solution} id={id} group={p.group} />
                {!layout && <Gallery slots={galleryImgs} group={p.group} />}
              </>
            )}
          </section>
        )}

        {/* extra main section (e.g. FEEDBACK & ITERATION) — own number, before Outcome */}
        {p.extraSection && (
          <section className="block">
            <div className="block__head"><span className="block__no">{no()}</span><h2 className="block__title">{p.extraSection.title}</h2></div>
            <Steps items={p.extraSection.steps} id={id} group={p.group} />
          </section>
        )}

        {p.outcomes?.length > 0 && (
          <section className="block">
            <div className="block__head"><span className="block__no">{no()}</span><h2 className="block__title">Outcome &amp; Achievements</h2></div>
            {layout && layout.outcome && layout.outcome.position !== "after" && (
              <div className="imgrow-wrap">
                <div className="imgrow imgrow--full" style={{ "--per-row": 2, "--detail-h": `${layout.outcome.imgHeight || 440}px` }}>
                  {outcomeImages.map((s, i) => (<Figure key={i} slot={s} group={p.group} wrap />))}
                </div>
                {layout.outcome.caption && <div className="imgrow__cap thai">{layout.outcome.caption}</div>}
              </div>
            )}
            <div className="outcomes">
              {p.outcomes.map((o, i) => (
                <div className="outcome" key={i}>
                  <div className="outcome__big">{o.big}</div>
                  <div className="outcome__label">{o.label}</div>
                  <div className="outcome__t thai">{o.t}</div>
                </div>
              ))}
            </div>
            {layout && layout.outcome && layout.outcome.position === "after" && (
              <ImageRow slots={outcomeImages} perRow={layout.outcome.perRow || 1} group={p.group} caption={layout.outcome.caption} full imgHeight={layout.outcome.imgHeight || 420} />
            )}
          </section>
        )}
      </div>

      <nav className="detail__nav" aria-label="More projects">
        <Link to={`/work/${prev.id}`} className="pn">
          <span className="pn__label">← Prev / {pad(displayIndex(prev.id))}</span>
          <span className="pn__title">{prev.title}</span>
        </Link>
        <Link to={`/work/${next.id}`} className="pn next">
          <span className="pn__label">Next / {pad(displayIndex(next.id))} →</span>
          <span className="pn__title">{next.title}</span>
        </Link>
      </nav>
    </article>
  );
}
