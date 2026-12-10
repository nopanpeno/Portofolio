import { info } from "../data/info";

export default function About() {
  return (
    <section id="tentang" className="section">
      <div className="container about">
        <div>
          <h2>Tentang</h2>
          <p className="lead">Tinggal di {info.location}.</p>
          <p>{info.education}.</p>
        </div>

        <div>
          <h3>Riwayat pendidikan</h3>
          <ul className="timeline">
            {info.history.map((h) => (
              <li key={h.year}>
                <strong>{h.year}</strong>
                {h.place}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
