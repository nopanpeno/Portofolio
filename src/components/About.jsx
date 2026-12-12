import { useI18n } from "../i18n/context";

export default function About() {
  const { c } = useI18n();
  const a = c.ui.about;

  return (
    <section id="tentang" className="section">
      <div className="container">
        <h2>{c.ui.nav.about}</h2>
        <p className="about-lead" style={{ marginTop: 24 }}>{a.lead(c.location)}</p>
        <p className="about-body">{a.video}</p>
        <p className="about-body">{a.web(c.webProjects.length)}</p>

        <div className="about-cols">
          <div>
            <h3>{a.skills}</h3>
            <ul>
              {c.skills.map((s) => (
                <li key={s.id}>
                  <strong>{s.title}</strong>
                  <span>{s.tools.map((t) => `${t.name} (${t.level.toLowerCase()})`).join(", ")}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3>{a.education}</h3>
            <ul>
              {c.history.map((h) => (
                <li key={h.year}>
                  <strong>{h.place}</strong>
                  <span>{h.year}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
