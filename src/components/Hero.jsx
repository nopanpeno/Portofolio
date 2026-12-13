import { useI18n } from "../i18n/context";
import { ChatIcon, GridIcon, MailIcon } from "./icons";

export default function Hero() {
  const { c } = useI18n();
  const firstName = c.name.split(" ")[0];
  const contactHref = c.whatsapp ? `https://wa.me/${c.whatsapp}` : `mailto:${c.email}`;

  return (
    <header id="home" className="hero">
      <div className="hero-text">
        <h1>{c.ui.hero.title(firstName)}</h1>
        <p className="hero-lead">{c.ui.hero.lead(c.location)}</p>

        <div className="btn-row">
          <a
            href={contactHref}
            className="btn"
            {...(c.whatsapp ? { target: "_blank", rel: "noreferrer" } : {})}
          >
            {c.whatsapp ? <ChatIcon /> : <MailIcon />}
            {c.whatsapp ? c.ui.cta.whatsapp : c.ui.cta.email}
          </a>
          <a href="#karya" className="btn btn-ghost">
            <GridIcon />
            {c.ui.cta.work}
          </a>
        </div>

        <div className="hero-proof">
          {c.proof.map((p) => (
            <div key={p.label}>
              <strong>{p.value}</strong>
              {p.label}
            </div>
          ))}
        </div>
      </div>

      <div className="hero-panel">
        <p className="hero-tag">{c.tagline}</p>
        <img
          src={`${import.meta.env.BASE_URL}${c.photo}`}
          alt={c.ui.hero.photoAlt(c.name)}
          className="hero-photo"
        />
      </div>
    </header>
  );
}
