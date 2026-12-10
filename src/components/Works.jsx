import { webProjects, videoGroups } from "../data/info";

export default function Works() {
  return (
    <section id="karya" className="section">
      <div className="container">
        <h2>Karya</h2>
        <p className="section-lead">
          Website yang saya buat dan contoh edit video. Semua demo bisa dibuka langsung.
        </p>

        <div className="cards cards-2">
          {webProjects.map((p) => (
            <article key={p.id} className="card work">
              <h3>{p.title}</h3>
              <p className="sub">{p.subtitle}</p>
              <p>{p.desc}</p>
              <a href={p.demo} target="_blank" rel="noreferrer" className="text-link">
                Buka demo →
              </a>
            </article>
          ))}
        </div>

        <h3 className="sub-head">Video</h3>

        {videoGroups.map((g) => (
          <div key={g.id} className="video-group">
            <h4>{g.title}</h4>
            <p className="sub">{g.subs} · {g.note}</p>
            <ul className="video-list">
              {g.items.map((v) => (
                <li key={v.url}>
                  <a href={v.url} target="_blank" rel="noreferrer">{v.title}</a>
                  <span>{v.views}</span>
                </li>
              ))}
            </ul>
            <a href={g.channel} target="_blank" rel="noreferrer" className="text-link channel-link">
              Lihat kanal →
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
