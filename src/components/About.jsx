import { info, skills } from "../data/info";

export default function About() {
  return (
    <section id="tentang" className="section">
      <div className="container">
        <h2>Tentang</h2>
        <p className="about-lead" style={{ marginTop: 24 }}>
          Mahasiswa Amikom Yogyakarta, tinggal di {info.location}. Edit video dan website saya
          kerjakan sendiri dari ide sampai jadi.
        </p>

        <div className="about-cols">
          <div>
            <h3>Skill</h3>
            <ul>
              {skills.map((s) => (
                <li key={s.id}>
                  <strong>{s.title}</strong>
                  <span>{s.tools.map((t) => `${t.name} (${t.level.toLowerCase()})`).join(", ")}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3>Pendidikan</h3>
            <ul>
              {info.history.map((h) => (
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
