import { X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Language, UI_TEXT } from '../game/i18n';
import { usePWAInstall } from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  lang: Language;
}

function AndroidLogo({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <path
        d="M7.2 7.4L5.6 4.7a.55.55 0 0 1 .95-.55l1.65 2.86A8.1 8.1 0 0 1 12 6.1c1.35 0 2.63.32 3.8.91l1.65-2.86a.55.55 0 1 1 .95.55l-1.6 2.7c2.05 1.32 3.45 3.48 3.66 6.02H3.54c.21-2.54 1.61-4.7 3.66-6.02ZM9 10.6a.95.95 0 1 0 0-1.9.95.95 0 0 0 0 1.9Zm6 0a.95.95 0 1 0 0-1.9.95.95 0 0 0 0 1.9ZM4.5 14.6h15v2.2a2.2 2.2 0 0 1-2.2 2.2H6.7a2.2 2.2 0 0 1-2.2-2.2v-2.2Z"
        fill="#A4C639"
      />
    </svg>
  );
}

function AppleLogo({ size = 17, color = '#FFFFFF' }: { size?: number; color?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <path
        d="M16.36 12.68c.02 2.23 1.96 2.97 1.98 2.98-.02.05-.31 1.06-1.02 2.1-.61.89-1.25 1.78-2.25 1.8-.98.02-1.3-.58-2.42-.58-1.13 0-1.48.56-2.41.6-.96.03-1.7-.96-2.32-1.85-1.27-1.84-2.24-5.19-.94-7.46.65-1.13 1.81-1.84 3.07-1.86.95-.02 1.85.64 2.43.64.58 0 1.67-.79 2.81-.67.48.02 1.83.19 2.7 1.46-.07.04-1.61.94-1.63 2.94Zm-1.86-5.53c.51-.62.86-1.48.77-2.35-.74.03-1.64.49-2.17 1.11-.47.55-.89 1.43-.78 2.27.83.06 1.67-.42 2.18-1.03Z"
        fill={color}
      />
    </svg>
  );
}

export function PWAInstallButton({ lang }: PWAInstallButtonProps) {
  const t = UI_TEXT[lang];
  const { isInstallable, isInstalled, isIOS, isAndroid, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);
  const [guideTab, setGuideTab] = useState<'android' | 'ios'>('android');
  const [isMacLike, setIsMacLike] = useState(false);

  useEffect(() => {
    if (typeof navigator !== 'undefined') {
      const ua = navigator.userAgent.toLowerCase();
      setIsMacLike(/macintosh|mac os x/.test(ua));
    }
  }, []);

  const showAppleIcon = isIOS || (isMacLike && !isAndroid);

  useEffect(() => {
    if (showGuide) {
      setGuideTab(showAppleIcon ? 'ios' : 'android');
    }
  }, [showGuide, showAppleIcon]);

  if (isInstalled) {
    return null;
  }

  const label = isInstallable
    ? t.pwa.install
    : showAppleIcon
    ? t.pwa.iosBtn
    : t.pwa.androidBtn;

  return (
    <>
      <button
        type="button"
        onClick={() => {
          if (isInstallable) {
            void install();
          } else {
            setShowGuide(true);
          }
        }}
        title={label}
        aria-label={label}
        data-testid="platform-install-btn"
        className={`w-9 h-9 [@media(max-height:520px)]:w-8 [@media(max-height:520px)]:h-8 rounded-2xl bg-[#1F1510]/78 hover:bg-[#2C1E16]/92 border ${
          isInstallable ? 'border-[#72EFDD]/60' : 'border-[#FFF3C4]/35'
        } shadow-[0_4px_14px_rgba(0,0,0,0.4)] cursor-pointer flex items-center justify-center transition-transform active:scale-95`}
      >
        {showAppleIcon ? <AppleLogo size={17} /> : <AndroidLogo size={19} />}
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
                {guideTab === 'ios' ? (
                  <AppleLogo size={20} color="#2C1A12" />
                ) : (
                  <AndroidLogo size={22} />
                )}
                <h3 className="font-display text-lg font-bold text-[#2C1A12]">
                  {guideTab === 'ios' ? t.pwa.iosTitle : t.pwa.androidTitle}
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

            <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-[#EADBA8] border-2 border-[#2C1A12]/20">
              <button
                type="button"
                onClick={() => setGuideTab('android')}
                className={`flex items-center justify-center gap-1.5 py-1.5 rounded-lg font-display text-xs font-bold cursor-pointer transition-colors ${
                  guideTab === 'android'
                    ? 'bg-[#2C1A12] text-[#A4C639]'
                    : 'text-[#2C1A12]/75 hover:bg-[#F5E8BF]'
                }`}
              >
                <AndroidLogo size={15} />
                <span>Android</span>
              </button>
              <button
                type="button"
                onClick={() => setGuideTab('ios')}
                className={`flex items-center justify-center gap-1.5 py-1.5 rounded-lg font-display text-xs font-bold cursor-pointer transition-colors ${
                  guideTab === 'ios'
                    ? 'bg-[#2C1A12] text-white'
                    : 'text-[#2C1A12]/75 hover:bg-[#F5E8BF]'
                }`}
              >
                <AppleLogo size={14} color={guideTab === 'ios' ? '#FFFFFF' : '#2C1A12'} />
                <span>iOS</span>
              </button>
            </div>

            {guideTab === 'ios' ? (
              <ol className="text-sm font-semibold text-[#2C1A12] space-y-1.5 list-decimal list-inside">
                <li>
                  {t.pwa.iosStep1Before}
                  <strong>{t.pwa.iosStep1Strong}</strong>
                  {t.pwa.iosStep1After}
                </li>
                <li>
                  {t.pwa.iosStep2Before}
                  <strong>{t.pwa.iosStep2Strong}</strong>
                  {t.pwa.iosStep2After}
                </li>
                <li>
                  {t.pwa.iosStep3Before}
                  <strong>{t.pwa.iosStep3Strong}</strong>
                  {t.pwa.iosStep3After}
                </li>
              </ol>
            ) : (
              <ol className="text-sm font-semibold text-[#2C1A12] space-y-1.5 list-decimal list-inside">
                <li>
                  {t.pwa.androidStep1Before}
                  <strong>⋮</strong>
                  {t.pwa.androidStep1After}
                </li>
                <li>
                  {t.pwa.androidStep2Before}
                  <strong>{t.pwa.androidStep2Strong1}</strong>
                  {t.pwa.androidStep2Mid}
                  <strong>{t.pwa.androidStep2Strong2}</strong>
                  {t.pwa.androidStep2After}
                </li>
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
