import { useI18n } from "../i18n/context";
import LiteShort from "./LiteShort";

export default function Works() {
  const { c } = useI18n();
  const w = c.ui.works;

  return (
    <section id="karya" className="section tint">
      <div className="container">
        <h2>{w.title}</h2>

        <h3 className="sub-head" style={{ marginTop: 40 }}>{w.webHead}</h3>
        <div className="web-list">
          {c.webProjects.map((p, i) => (
            <a key={p.id} href={p.demo} target="_blank" rel="noreferrer" className="web-card">
              <span className="web-no" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
              <h3>
                {p.title}
                <span className="sub">{p.subtitle}</span>
              </h3>
              <p>{p.desc}</p>
              <span className="go">{c.ui.cta.openDemo}</span>
            </a>
          ))}
        </div>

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
