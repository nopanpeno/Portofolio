import { webProjects, videoGroups } from "../data/info";
import LiteShort from "./LiteShort";

export default function Works() {
  return (
    <section id="karya" className="section tint">
      <div className="container">
        <h2>Karya</h2>

        <h3 className="sub-head" style={{ marginTop: 40 }}>Website yang saya buat</h3>
        <div className="web-list">
          {webProjects.map((p) => (
            <a key={p.id} href={p.demo} target="_blank" rel="noreferrer" className="web-row">
              <h3>
                {p.title}
                <span className="sub">{p.subtitle}</span>
              </h3>
              <p>{p.desc}</p>
              <span className="go">Buka demo</span>
            </a>
          ))}
        </div>

        <div className="video-block">
          <h3 className="sub-head">Video yang saya edit</h3>
          <div className="channels">
            {videoGroups.map((g) => (
              <div key={g.id} className="channel">
                <h4>{g.title}</h4>
                <p className="meta">{g.subs}. {g.note}</p>
                <LiteShort id={g.items[0].url.split("/shorts/")[1]} title={g.items[0].title} />
                <ul className="video-list">
                  {g.items.map((v) => (
                    <li key={v.url}>
                      <a href={v.url} target="_blank" rel="noreferrer">{v.title}</a>
                      <span className="views">{v.views}</span>
                    </li>
                  ))}
                </ul>
                <a href={g.channel} target="_blank" rel="noreferrer" className="link">
                  Buka kanal
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
