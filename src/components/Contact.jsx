import { useI18n } from "../i18n/context";

// Ikon garis tipis, tanpa logo merek dan tanpa emoji.
const iconProps = {
  width: 20,
  height: 20,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": "true",
};

function ChatIcon() {
  return (
    <svg {...iconProps}>
      <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg {...iconProps}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  );
}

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
      </div>
    </section>
  );
}
