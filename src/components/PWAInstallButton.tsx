import { Download, Smartphone, X } from 'lucide-react';
import { useState } from 'react';
import { Language, UI_TEXT } from '../game/i18n';
import { usePWAInstall } from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  lang: Language;
}

export function PWAInstallButton({ lang }: PWAInstallButtonProps) {
  const t = UI_TEXT[lang];
  const { isInstallable, isInstalled, isIOS, isAndroid, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={install}
        className="rounded-2xl bg-[#1F1510]/78 hover:bg-[#2C1E16]/92 border border-[#72EFDD]/50 px-3.5 py-2 [@media(max-height:520px)]:py-1.5 font-display text-sm font-bold text-[#B8FFF5] shadow-[0_4px_14px_rgba(0,0,0,0.4)] cursor-pointer whitespace-nowrap flex items-center gap-1.5 transition-transform active:scale-95"
      >
        <Download size={16} />
        <span>{t.pwa.install}</span>
      </button>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setShowGuide(true)}
        className="rounded-2xl bg-[#1F1510]/78 hover:bg-[#2C1E16]/92 border border-[#FFF3C4]/35 px-3.5 py-2 [@media(max-height:520px)]:py-1.5 font-display text-sm font-bold text-[#FFF8E1] shadow-[0_4px_14px_rgba(0,0,0,0.4)] cursor-pointer whitespace-nowrap flex items-center gap-1.5 transition-transform active:scale-95"
      >
        <Smartphone size={16} className="text-[#8AC7E5]" />
        <span>{isIOS ? t.pwa.iosBtn : t.pwa.androidBtn}</span>
      </button>

      {showGuide && (
        <div
          className="fixed inset-0 z-30 flex items-center justify-center p-4 bg-[#2C1A12]/50 pointer-events-auto"
          onClick={() => setShowGuide(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={t.pwa.dialogAria}
            className="card-ink rounded-3xl w-full max-w-[380px] p-5 flex flex-col gap-3 text-left"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Smartphone size={20} className="text-[#2C1A12]" />
                <h3 className="font-display text-lg font-bold text-[#2C1A12]">
                  {isIOS ? t.pwa.iosTitle : t.pwa.androidTitle}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                aria-label={t.pwa.close}
                className="w-8 h-8 rounded-lg bg-[#F2E4B3] border-2 border-[#2C1A12] flex items-center justify-center cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            {isIOS ? (
              <ol className="text-sm font-semibold text-[#2C1A12] space-y-1.5 list-decimal list-inside">
                <li>{t.pwa.iosStep1Before}<strong>{t.pwa.iosStep1Strong}</strong>{t.pwa.iosStep1After}</li>
                <li>{t.pwa.iosStep2Before}<strong>{t.pwa.iosStep2Strong}</strong>{t.pwa.iosStep2After}</li>
                <li>{t.pwa.iosStep3Before}<strong>{t.pwa.iosStep3Strong}</strong>{t.pwa.iosStep3After}</li>
              </ol>
            ) : (
              <ol className="text-sm font-semibold text-[#2C1A12] space-y-1.5 list-decimal list-inside">
                <li>{t.pwa.androidStep1Before}<strong>⋮</strong>{t.pwa.androidStep1After}</li>
                <li>{t.pwa.androidStep2Before}<strong>{t.pwa.androidStep2Strong1}</strong>{t.pwa.androidStep2Mid}<strong>{t.pwa.androidStep2Strong2}</strong>{t.pwa.androidStep2After}</li>
                <li>{isAndroid ? t.pwa.androidStep3Mobile : t.pwa.androidStep3Desktop}</li>
              </ol>
            )}

            <button
              type="button"
              onClick={() => setShowGuide(false)}
              className="btn-ink w-full rounded-xl bg-[#F48C25] hover:bg-[#FF9C38] py-2 font-display text-base font-bold text-[#2C1A12] cursor-pointer"
            >
              {t.pwa.understood}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
