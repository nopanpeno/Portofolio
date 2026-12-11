import { services, process, pricing } from "../data/info";

export default function Services() {
  return (
    <section id="jasa" className="section">
      <div className="container split">
        <div className="side">
          <h2>Jasa</h2>
          <p>Dua hal yang saya kerjakan. Contoh hasilnya ada di bagian Karya.</p>
        </div>

        <div>
          {services.map((s) => (
            <article key={s.id} className="service">
              <h3>{s.title}</h3>
              <p className="service-desc">{s.desc}</p>
              <ul>
                {s.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </article>
          ))}

          <div className="process">
            <h3>Cara kerja</h3>
            <ol>
              {process.map((p) => (
                <li key={p.id}>
                  <strong>{p.title}</strong>
                  <span>{p.desc}</span>
                </li>
              ))}
            </ol>
            <p className="pricing">{pricing}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
