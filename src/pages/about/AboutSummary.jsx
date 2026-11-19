import { useEffect, useRef, useState } from "react";
import { FaListUl, FaTimes } from "react-icons/fa";
import { useLanguage } from "../../context/LanguageContext";
import { ABOUT_PAGES, ABOUT_SUMMARIES } from "../../data/aboutPages";
import "./AboutSummary.css";

const t = {
  open: { en: "Summary", it: "Sommario" },
  kicker: { en: "In short", it: "In breve" },
  hint: {
    en: "Short on time? Here is the key of this page.",
    it: "Poco tempo? Ecco l'essenziale di questa pagina.",
  },
  close: { en: "Close summary", it: "Chiudi sommario" },
};

/**
 * "Summary" button that opens an accessible overlay with a short, scannable
 * digest of the current About page for readers who skip long articles.
 */
export default function AboutSummary({ slug }) {
  const { language } = useLanguage();
  const [open, setOpen] = useState(false);
  const closeRef = useRef(null);

  const page = ABOUT_PAGES[slug];
  const digest = ABOUT_SUMMARIES[slug];

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  if (!page || !digest) return null;

  const points = digest[language] || digest.en;
  const title = page.label[language] || page.label.en;

  return (
    <>
      <button
        type="button"
        className="about-summary-btn"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        aria-expanded={open}
      >
        <FaListUl aria-hidden="true" />
        {t.open[language]}
      </button>

      {open && (
        <div
          className="about-summary-overlay"
          onClick={() => setOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="about-summary-title"
        >
          <div className="about-summary-panel" onClick={(event) => event.stopPropagation()}>
            <button
              ref={closeRef}
              type="button"
              className="about-summary-close"
              onClick={() => setOpen(false)}
              aria-label={t.close[language]}
              title={t.close[language]}
            >
              <FaTimes />
            </button>

            <span className="about-summary-kicker">{t.kicker[language]}</span>
            <h2 id="about-summary-title" className="about-summary-title">
              {title}
            </h2>
            <p className="about-summary-hint">{t.hint[language]}</p>

            <ul className="about-summary-list">
              {points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </>
  );
}
