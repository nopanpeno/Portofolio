import { useI18n } from "../i18n/context";

export default function Services() {
  const { c } = useI18n();
  const s = c.ui.services;

  return (
    <section id="jasa" className="section">
      <div className="container split">
        <div className="side">
          <h2>{s.title}</h2>
          <p>{s.intro}</p>
        </div>

        <div>
          {c.services.map((svc) => (
            <article key={svc.id} className="service">
              <h3>{svc.title}</h3>
              <p className="service-desc">{svc.desc}</p>
              <ul>
                {svc.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </article>
          ))}

          <div className="process">
            <h3>{s.process}</h3>
            <ol>
              {c.process.map((p) => (
                <li key={p.id}>
                  <strong>{p.title}</strong>
                  <span>{p.desc}</span>
                </li>
              ))}
            </ol>
            <p className="pricing">{c.pricing}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
