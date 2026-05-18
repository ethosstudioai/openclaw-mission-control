"use client";

export function LanguageToggle({ lang, onChange }) {
  return (
    <div className="controls">
      <button className={`btn ${lang === 'pt' ? 'active' : ''}`} onClick={() => onChange('pt')}>PT</button>
      <button className={`btn ${lang === 'en' ? 'active' : ''}`} onClick={() => onChange('en')}>EN</button>
    </div>
  );
}
