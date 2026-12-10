import { skills } from "../data/info";

export default function Skills() {
  return (
    <section id="skills" className="section alt">
      <div className="container">
        <h2>Skill</h2>
        <p className="section-lead">Tools yang saya pakai.</p>

        <div>
          {skills.map((s) => (
            <div key={s.id} className="skill-row">
              <div>
                <strong>{s.title}</strong>
                <div className="tool">{s.tool}</div>
              </div>
              <span className="pill">{s.level}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
