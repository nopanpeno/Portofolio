import { info } from "../data/info";

export default function Contact() {
  return (
    <section id="kontak" className="section">
      <div className="container">
        <h2>Kontak</h2>
        <p className="section-lead">
          Mau pesan jasa atau ngobrol soal proyek? Hubungi saya lewat salah satu cara di bawah.
        </p>

        <div className="btn-row">
          <a href={`mailto:${info.email}`} className="btn">Kirim email</a>
          {info.whatsapp && (
            <a
              href={`https://wa.me/${info.whatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="btn btn-outline"
            >
              WhatsApp
            </a>
          )}
        </div>

        <p className="muted small contact-email">{info.email}</p>
      </div>
    </section>
  );
}
