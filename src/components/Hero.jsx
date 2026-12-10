import { useEffect, useState } from "react";
import { info } from "../data/info";

export default function Hero() {
  const [index, setIndex] = useState(0);

  // Ganti peran setiap 2,5 detik
  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % info.roles.length);
    }, 2500);
    return () => clearInterval(timer);
  }, []);

  return (
    <header id="home" className="hero">
      <div className="container">
        <div>
          <p className="eyebrow">Freelance · {info.location}</p>
          <h1>{info.name}</h1>
          <p className="role">
            Saya seorang <span className="typed">{info.roles[index]}</span>
          </p>
          <p className="hero-lead">{info.tagline}</p>
          <div className="btn-row">
            <a href="#jasa" className="btn">Lihat jasa</a>
            <a href="#kontak" className="btn btn-outline">Hubungi saya</a>
          </div>
        </div>

        <img
          src={`${import.meta.env.BASE_URL}${info.photo}`}
          alt={`Foto ${info.name}`}
          className="hero-photo"
        />
      </div>
    </header>
  );
}
