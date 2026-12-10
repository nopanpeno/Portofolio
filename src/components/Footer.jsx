import { info } from "../data/info";

const YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <p>{info.name}</p>
        <p>© {YEAR} {info.name}. Semua hak dilindungi.</p>
      </div>
    </footer>
  );
}
