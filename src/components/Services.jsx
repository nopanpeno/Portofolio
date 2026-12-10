import { services } from "../data/info";

export default function Services() {
  return (
    <section id="jasa" className="section alt">
      <div className="container">
        <h2>Jasa</h2>
        <p className="section-lead">Dua jasa utama. Contoh hasilnya ada di bagian Karya.</p>

        <div className="cards">
          {services.map((s) => (
            <article key={s.id} className="card">
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
              <ul>
                {s.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
