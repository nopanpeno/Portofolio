import { useRef, useState } from "react";
import { useI18n } from "../i18n/context";
import LiteShort from "./LiteShort";
import { PlayIcon } from "./icons";

export default function Works() {
  const { c } = useI18n();
  const w = c.ui.works;
  const dialogRef = useRef(null);
  const [current, setCurrent] = useState(null);
  const [previewLoaded, setPreviewLoaded] = useState(false);

  // Iframe hanya ada saat preview dibuka, jadi game dan WebRTC berhenti saat ditutup.
  function openPreview(p) {
    setPreviewLoaded(false);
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
          {c.webProjects.map((p) => (
            <div key={p.id} className="web-row">
              <h3>
                {p.title}
                <span className="sub">{p.subtitle}</span>
              </h3>
              <p>{p.desc}</p>
              <div className="web-actions">
                <button type="button" className="preview-btn" onClick={() => openPreview(p)}>
                  {c.ui.cta.preview}
                </button>
                <a href={p.demo} target="_blank" rel="noreferrer" className="go">
                  {c.ui.cta.openDemo}
                </a>
              </div>
            </div>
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
              <div className="preview-body">
                {!previewLoaded && (
                  <p className="preview-status" role="status">{c.ui.cta.previewLoading}</p>
                )}
                <iframe
                  className="preview-frame"
                  src={current.demo}
                  title={`Preview ${current.title}`}
                  onLoad={() => setPreviewLoaded(true)}
                />
                <p className="preview-hint">
                  {c.ui.cta.previewHint}{" "}
                  <a href={current.demo} target="_blank" rel="noreferrer" className="link">
                    {c.ui.cta.newTab}
                  </a>
                </p>
              </div>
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
                <a href={g.channel} target="_blank" rel="noreferrer" className="link link-ic">
                  <PlayIcon />
                  <span>{c.ui.cta.openChannel}</span>
                </a>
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
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
