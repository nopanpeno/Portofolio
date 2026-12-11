import { info } from "../data/info";

export default function Contact() {
  return (
    <section id="kontak" className="section tint contact">
      <div className="container">
        <h2>Punya proyek video atau website?</h2>
        <p>Ceritakan kebutuhanmu. Saya balas dan kasih gambaran pengerjaannya.</p>

        <div className="btn-row">
          {info.whatsapp && (
            <a href={`https://wa.me/${info.whatsapp}`} target="_blank" rel="noreferrer" className="btn">
              Chat lewat WhatsApp
            </a>
          )}
          <a href={`mailto:${info.email}`} className={info.whatsapp ? "btn btn-ghost" : "btn"}>
            Kirim email
          </a>
        </div>

        <a href={`mailto:${info.email}`} className="contact-mail">{info.email}</a>
      </div>
    </section>
  );
}
