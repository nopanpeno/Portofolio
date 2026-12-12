import { useEffect, useRef, useState } from "react";
import { useI18n } from "../i18n/context";
import LangToggle from "./LangToggle";

export default function Navbar() {
  const { c } = useI18n();
  const [open, setOpen] = useState(false);
  const menuBtnRef = useRef(null);
  const n = c.ui.nav;

  // Escape menutup menu dan mengembalikan fokus ke tombol menu.
  useEffect(() => {
    if (!open) return;
    function onKey(e) {
      if (e.key === "Escape") {
        setOpen(false);
        menuBtnRef.current?.focus();
      }
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const links = [
    { href: "#jasa", label: n.services },
    { href: "#karya", label: n.work },
    { href: "#tentang", label: n.about },
  ];

  return (
    <nav className="navbar" aria-label={n.main}>
      <div className="container">
        <a href="#home" className="logo">{c.name}</a>

        <button
          ref={menuBtnRef}
          className="menu-btn"
          onClick={() => setOpen(!open)}
          aria-label={open ? n.close : n.open}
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
            <a href="#kontak" className="nav-cta">{n.contact}</a>
          </li>
          <li className="lang-item">
            <LangToggle />
          </li>
        </ul>
      </div>
    </nav>
  );
}
