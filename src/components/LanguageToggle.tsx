import { Language, UI_TEXT } from '../game/i18n';

interface LanguageToggleProps {
  lang: Language;
  onChange: (lang: Language) => void;
  variant?: 'floating' | 'card';
}

function PolandFlagSvg() {
  return (
    <svg viewBox="0 0 24 16" className="w-6 h-4 rounded-[3px] block shrink-0" aria-hidden="true">
      <rect width="24" height="8" y="0" fill="#FFFFFF" />
      <rect width="24" height="8" y="8" fill="#DC143C" />
      <rect
        x="0.35"
        y="0.35"
        width="23.3"
        height="15.3"
        rx="2.2"
        fill="none"
        stroke="rgba(44,26,18,0.35)"
        strokeWidth="0.7"
      />
    </svg>
  );
}

function UkFlagSvg() {
  return (
    <svg viewBox="0 0 24 16" className="w-6 h-4 rounded-[3px] block shrink-0" aria-hidden="true">
      <rect width="24" height="16" fill="#012169" />
      {/* White diagonal saltire */}
      <path d="M0,0 L24,16 M24,0 L0,16" stroke="#FFFFFF" strokeWidth="3.2" />
      {/* Red diagonal saltire */}
      <path d="M0,0 L24,16 M24,0 L0,16" stroke="#C8102E" strokeWidth="1.4" />
      {/* White central cross */}
      <path d="M12,0 L12,16 M0,8 L24,8" stroke="#FFFFFF" strokeWidth="4.6" />
      {/* Red central cross */}
      <path d="M12,0 L12,16 M0,8 L24,8" stroke="#C8102E" strokeWidth="2.6" />
      <rect
        x="0.35"
        y="0.35"
        width="23.3"
        height="15.3"
        rx="2.2"
        fill="none"
        stroke="rgba(44,26,18,0.35)"
        strokeWidth="0.7"
      />
    </svg>
  );
}

export function LanguageToggle({ lang, onChange, variant = 'floating' }: LanguageToggleProps) {
  const t = UI_TEXT[lang];
  const containerClass =
    variant === 'card'
      ? 'inline-flex items-center gap-1 p-1 rounded-xl bg-[#FFF9E6] border-2 border-[#2C1A12]'
      : 'flex items-center gap-1 p-1 rounded-2xl bg-[#1F1510]/78 border border-[#FFF3C4]/35 shadow-[0_4px_14px_rgba(0,0,0,0.38)]';

  const btnClass = (active: boolean) =>
    variant === 'card'
      ? `p-1 rounded-lg cursor-pointer transition-all flex items-center justify-center ${
          active
            ? 'bg-[#FFD84D] ring-2 ring-[#2C1A12] scale-105'
            : 'opacity-55 hover:opacity-100'
        }`
      : `p-1.5 [@media(max-height:520px)]:p-1 rounded-xl cursor-pointer transition-all flex items-center justify-center ${
          active
            ? 'bg-[#FFD84D] shadow-[0_0_0_1.5px_#2C1A12] scale-105'
            : 'opacity-65 hover:opacity-100 hover:bg-white/10'
        }`;

  return (
    <div className={containerClass} role="group" aria-label={t.languageSwitchAria}>
      <button
        type="button"
        onClick={() => onChange('pl')}
        aria-label={t.switchToPolish}
        aria-pressed={lang === 'pl'}
        data-lang="pl"
        className={btnClass(lang === 'pl')}
      >
        <PolandFlagSvg />
      </button>
      <button
        type="button"
        onClick={() => onChange('en')}
        aria-label={t.switchToEnglish}
        aria-pressed={lang === 'en'}
        data-lang="en"
        className={btnClass(lang === 'en')}
      >
        <UkFlagSvg />
      </button>
    </div>
  );
}
