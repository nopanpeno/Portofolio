import { useI18n } from "../i18n/context";
import { ChatIcon, MailIcon } from "./icons";

export default function Contact() {
  const { c } = useI18n();
  const u = c.ui.contact;

  return (
    <section id="kontak" className="section tint contact">
      <div className="container">
        <h2>{u.title}</h2>
        <p>{u.text}</p>

        <div className="btn-row">
          {c.whatsapp && (
            <a href={`https://wa.me/${c.whatsapp}`} target="_blank" rel="noreferrer" className="btn">
              <ChatIcon />
              {c.ui.cta.whatsapp}
            </a>
          )}
          <a href={`mailto:${c.email}`} className={c.whatsapp ? "btn btn-ghost" : "btn"}>
            <MailIcon />
            {c.ui.cta.email}
          </a>
        </div>

        <a href={`mailto:${c.email}`} className="contact-mail">{c.email}</a>
        <a href={c.github} target="_blank" rel="noreferrer" className="contact-mail contact-github">github.com/nopanpeno</a>
      </div>
    </section>
  );
}
