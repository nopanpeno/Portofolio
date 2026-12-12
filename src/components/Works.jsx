import { useRef, useState } from "react";
import { useI18n } from "../i18n/context";
import LiteShort from "./LiteShort";

export default function Works() {
  const { c } = useI18n();
  const w = c.ui.works;
  const dialogRef = useRef(null);
  const [current, setCurrent] = useState(null);

  // Iframe hanya ada saat preview dibuka, jadi game dan WebRTC berhenti saat ditutup.
  function openPreview(p) {
    setCurrent(p);
    dialogRef.current?.showModal();
  }
  function closePreview() {
    dialogRef.current?.close();
  }

  return (
    <section id="karya" className="section tint">
      <div className="container">
        <h2>{w.title}</h2>

        <h3 className="sub-head" style={{ marginTop: 40 }}>{w.webHead}</h3>
        <div className="web-list">
          {c.webProjects.map((p, i) => (
            <article key={p.id} className="web-card">
              {p.image && (
                <img
                  className="web-img"
                  src={`${import.meta.env.BASE_URL}${p.image}`}
                  alt=""
                  width="800"
                  height="420"
                  loading="lazy"
                />
              )}
              <span className="web-no" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
              <h3>
                {p.title}
                <span className="sub">{p.subtitle}</span>
              </h3>
              <p>{p.desc}</p>
              <div className="web-actions">
                <button type="button" className="btn btn-ghost" onClick={() => openPreview(p)}>
                  {c.ui.cta.preview}
                </button>
                <a href={p.demo} target="_blank" rel="noreferrer" className="go">
                  {c.ui.cta.openDemo}
                </a>
              </div>
            </article>
          ))}
        </div>

        <dialog
          ref={dialogRef}
          className="preview"
          aria-labelledby="preview-title"
          onClose={() => setCurrent(null)}
          onClick={(e) => {
            if (e.target === e.currentTarget) closePreview();
          }}
        >
          <div className="preview-inner">
            <div className="preview-bar">
              <h3 id="preview-title">{current?.title ?? ""}</h3>
              <a href={current?.demo ?? "#"} target="_blank" rel="noreferrer" className="go">
                {c.ui.cta.newTab}
              </a>
              <button type="button" className="preview-close" onClick={closePreview} aria-label={c.ui.cta.close}>
                ✕
              </button>
            </div>
            {current && (
              <iframe className="preview-frame" src={current.demo} title={`Preview ${current.title}`} />
            )}
          </div>
        </dialog>

        <div className="video-block">
          <h3 className="sub-head">{w.videoHead}</h3>
          <div className="channels">
            {c.videoGroups.map((g) => (
              <div key={g.id} className="channel">
                <h4>{g.title}</h4>
                <p className="meta">{g.subs}. {g.note}</p>
                <LiteShort
                  id={g.items[0].url.split("/shorts/")[1]}
                  title={g.items[0].title}
                  label={c.ui.play(g.items[0].title)}
                />
                <ul className="video-list">
                  {g.items.map((v) => (
                    <li key={v.url}>
                      <a href={v.url} target="_blank" rel="noreferrer">{v.title}</a>
                      <span className="views">{v.views}</span>
                    </li>
                  ))}
                </ul>
                <a href={g.channel} target="_blank" rel="noreferrer" className="link">
                  {c.ui.cta.openChannel}
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
