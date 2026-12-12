import { LANGS } from "../data/info";
import { useI18n } from "../i18n/context";

export default function LangToggle() {
  const { lang, setLang, c } = useI18n();

  return (
    <div className="lang-toggle" role="group" aria-label={c.ui.nav.language}>
      {LANGS.map((code) => (
        <button
          key={code}
          type="button"
          lang={code}
          className="lang-btn"
          aria-pressed={lang === code}
          onClick={() => setLang(code)}
        >
          {code.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
