import { info, proof } from "../data/info";

export default function Hero() {
  const firstName = info.name.split(" ")[0];
  const contactHref = info.whatsapp ? `https://wa.me/${info.whatsapp}` : `mailto:${info.email}`;

  return (
    <header id="home" className="hero">
      <div className="hero-text">
        <h1>Saya {firstName}. Edit video pendek dan bikin website.</h1>
        <p className="hero-lead">
          Freelance dari {info.location}. Kirim footage atau ide, saya kerjakan sampai jadi.
        </p>

        <div className="btn-row">
          <a
            href={contactHref}
            className="btn"
            {...(info.whatsapp ? { target: "_blank", rel: "noreferrer" } : {})}
          >
            {info.whatsapp ? "Chat lewat WhatsApp" : "Kirim email"}
          </a>
          <a href="#karya" className="btn btn-ghost">Lihat karya</a>
        </div>

        <div className="hero-proof">
          {proof.map((p) => (
            <div key={p.label}>
              <strong>{p.value}</strong>
              {p.label}
            </div>
          ))}
        </div>
      </div>

      <div className="hero-panel">
        <p className="hero-tag">{info.tagline}</p>
        <img
          src={`${import.meta.env.BASE_URL}${info.photo}`}
          alt={`Foto ${info.name}`}
          className="hero-photo"
        />
      </div>
    </header>
  );
}
