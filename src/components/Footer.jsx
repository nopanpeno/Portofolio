import { useI18n } from "../i18n/context";

const YEAR = new Date().getFullYear();

export default function Footer() {
  const { c } = useI18n();

  return (
    <footer className="footer">
      <div className="container">
        <p>{c.name}</p>
        <p>{c.ui.footer(YEAR, c.name)}</p>
      </div>
    </footer>
  );
}
