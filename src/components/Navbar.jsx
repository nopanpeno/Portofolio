import { useState } from "react";
import { info } from "../data/info";

const links = [
  { href: "#jasa", label: "Jasa" },
  { href: "#karya", label: "Karya" },
  { href: "#tentang", label: "Tentang" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar" aria-label="Utama">
      <div className="container">
        <a href="#home" className="logo">{info.name}</a>

        <button
          className="menu-btn"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Tutup menu" : "Buka menu"}
          aria-expanded={open}
          aria-controls="nav-links"
        >
          <span className="menu-icon" aria-hidden="true">{open ? "✕" : "☰"}</span>
        </button>

        <ul
          id="nav-links"
          className={open ? "nav-links open" : "nav-links"}
          onClick={() => setOpen(false)}
        >
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href}>{l.label}</a>
            </li>
          ))}
          <li>
            <a href="#kontak" className="nav-cta">Hubungi saya</a>
          </li>
        </ul>
      </div>
    </nav>
  );
}
