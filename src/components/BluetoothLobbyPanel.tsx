import {
  Bluetooth,
  BluetoothConnected,
  BluetoothOff,
  Loader2,
  RefreshCw,
  Settings,
  Smartphone,
  Unplug,
} from 'lucide-react';
import {
  BtDevice,
  BtRole,
  BtStatus,
  BtTransportKind,
} from '../game/bluetooth';
import { Language, UI_TEXT } from '../game/i18n';

interface BluetoothLobbyPanelProps {
  lang: Language;
  transport: BtTransportKind;
  status: BtStatus;
  role: BtRole | null;
  peerName: string;
  errorCode: string;
  pairedDevices: BtDevice[];
  showDevicePicker: boolean;
  onHost: () => void;
  onToggleJoin: () => void;
  onRefreshDevices: () => void;
  onOpenSettings: () => void;
  onConnectDevice: (device: BtDevice) => void;
  onConnectWebBt: () => void;
  onDisconnect: () => void;
}

function mapErrorText(lang: Language, code: string): string {
  const b = UI_TEXT[lang].bt;
  switch (code) {
    case 'host_requires_android':
      return b.errHostAndroid;
    case 'permission_denied':
      return b.errPermission;
    case 'bt_disabled':
      return b.errDisabled;
    case 'bt_unsupported':
      return b.errUnsupported;
    case 'connect_failed':
      return b.errConnectFailed;
    case 'host_failed':
      return b.errHostFailed;
    default:
      return code;
  }
}

export function BluetoothLobbyPanel({
  lang,
  transport,
  status,
  role,
  peerName,
  errorCode,
  pairedDevices,
  showDevicePicker,
  onHost,
  onToggleJoin,
  onRefreshDevices,
  onOpenSettings,
  onConnectDevice,
  onConnectWebBt,
  onDisconnect,
}: BluetoothLobbyPanelProps) {
  const b = UI_TEXT[lang].bt;
  const isConnected = status === 'connected';
  const isHosting = status === 'hosting';
  const isConnecting = status === 'connecting';

  return (
    <div
      data-testid="bluetooth-lobby"
      className="w-full max-w-[420px] rounded-2xl bg-[#1F1510]/88 border border-[#62B6FF]/55 px-3 py-2.5 [@media(max-height:520px)]:px-2.5 [@media(max-height:520px)]:py-1.5 shadow-[0_8px_24px_rgba(0,0,0,0.48)] flex flex-col gap-2 [@media(max-height:520px)]:gap-1"
    >
      {/* Header row */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-[#9FD6FF] font-display text-xs sm:text-sm font-bold leading-none">
          {isConnected ? (
            <BluetoothConnected size={15} strokeWidth={2.6} className="text-[#80ED99]" />
          ) : transport === 'unsupported' ? (
            <BluetoothOff size={15} strokeWidth={2.5} className="text-[#FF9E8A]" />
          ) : (
            <Bluetooth size={15} strokeWidth={2.6} />
          )}
          <span>{b.title}</span>
        </div>

        {(isConnected || isHosting || isConnecting) && (
          <button
            type="button"
            onClick={onDisconnect}
            className="flex items-center gap-1 rounded-lg bg-[#3A221D] hover:bg-[#5E2A22] border border-[#FF856E]/55 px-2 py-1 text-[11px] font-display font-bold text-[#FFD5CC] cursor-pointer transition-colors"
          >
            <Unplug size={12} strokeWidth={2.5} />
            <span>{b.disconnectBtn}</span>
          </button>
        )}
      </div>

      {/* Connected state */}
      {isConnected && (
        <div className="flex items-center gap-2 rounded-xl bg-[#183024]/90 border border-[#80ED99]/60 px-2.5 py-1.5 text-[11px] sm:text-xs font-display font-bold text-[#B8F7C8]">
          <span className="w-2 h-2 rounded-full bg-[#80ED99] shrink-0" />
          <span className="truncate">
            {role === 'host' ? b.connectedHost(peerName) : b.connectedGuest(peerName)}
          </span>
        </div>
      )}

      {/* Waiting for peer (Host) */}
      {isHosting && (
        <div className="flex items-center gap-2 rounded-xl bg-[#1B2B40]/90 border border-[#62B6FF]/55 px-2.5 py-1.5 text-[11px] sm:text-xs font-display font-bold text-[#CFEAFF]">
          <Loader2 size={14} className="animate-spin shrink-0 text-[#62B6FF]" />
          <span>{b.waitingHost}</span>
        </div>
      )}

      {/* Connecting */}
      {isConnecting && (
        <div className="flex items-center gap-2 rounded-xl bg-[#1B2B40]/90 border border-[#62B6FF]/55 px-2.5 py-1.5 text-[11px] sm:text-xs font-display font-bold text-[#CFEAFF]">
          <Loader2 size={14} className="animate-spin shrink-0 text-[#62B6FF]" />
          <span className="truncate">{b.connecting}</span>
        </div>
      )}

      {/* Error or disconnect feedback */}
      {!isConnected && !isHosting && !isConnecting && errorCode && (
        <div className="rounded-xl bg-[#3B1914]/90 border border-[#FF856E]/60 px-2.5 py-1.5 text-[11px] font-medium text-[#FFD2C9] leading-snug">
          {mapErrorText(lang, errorCode)}
        </div>
      )}

      {/* Action buttons when idle / error */}
      {!isConnected && !isHosting && !isConnecting && (
        <>
          {transport === 'native' && (
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={onHost}
                className="flex items-center justify-center gap-1.5 rounded-xl bg-[#80ED99] hover:bg-[#95F4AA] text-[#1A2E20] px-2.5 py-2 [@media(max-height:520px)]:py-1.5 font-display text-xs sm:text-sm font-bold cursor-pointer active:scale-95 transition-transform shadow-sm"
              >
                <Bluetooth size={15} strokeWidth={2.6} />
                <span>{b.hostBtn}</span>
              </button>
              <button
                type="button"
                onClick={onToggleJoin}
                className="flex items-center justify-center gap-1.5 rounded-xl bg-[#62B6FF] hover:bg-[#7AC3FF] text-[#10263D] px-2.5 py-2 [@media(max-height:520px)]:py-1.5 font-display text-xs sm:text-sm font-bold cursor-pointer active:scale-95 transition-transform shadow-sm"
              >
                <Smartphone size={15} strokeWidth={2.6} />
                <span>{b.joinBtn}</span>
              </button>
            </div>
          )}

          {transport === 'web-client' && (
            <div className="flex flex-col gap-1.5">
              <button
                type="button"
                onClick={onConnectWebBt}
                className="w-full flex items-center justify-center gap-1.5 rounded-xl bg-[#62B6FF] hover:bg-[#7AC3FF] text-[#10263D] px-3 py-2 [@media(max-height:520px)]:py-1.5 font-display text-xs sm:text-sm font-bold cursor-pointer active:scale-95 transition-transform shadow-sm"
              >
                <Bluetooth size={15} strokeWidth={2.6} />
                <span>{b.webJoinBtn}</span>
              </button>
              <p className="text-[10px] sm:text-[11px] [@media(max-height:520px)]:text-[10px] text-[#E6DEC8]/90 leading-snug text-center text-balance">
                {b.browserNotice}
              </p>
            </div>
          )}

          {transport === 'unsupported' && (
            <p className="text-[10px] sm:text-[11px] [@media(max-height:520px)]:text-[10px] text-[#FFE0CC]/92 leading-snug text-center text-balance">
              {b.unsupportedNotice}
            </p>
          )}
        </>
      )}

      {/* Native Android paired devices list */}
      {transport === 'native' && showDevicePicker && !isConnected && !isHosting && !isConnecting && (
        <div className="flex flex-col gap-1.5 pt-1 border-t border-[#FFF3C4]/15">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-display font-bold text-[#FBF3D5]/90">
              {b.pairedDevices}
            </span>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={onRefreshDevices}
                aria-label={b.refreshBtn}
                className="p-1 rounded-lg bg-[#2E2019] hover:bg-[#443025] text-[#FFF3C4] cursor-pointer"
              >
                <RefreshCw size={12} strokeWidth={2.5} />
              </button>
              <button
                type="button"
                onClick={onOpenSettings}
                className="flex items-center gap-1 px-1.5 py-0.5 rounded-lg bg-[#2E2019] hover:bg-[#443025] text-[10px] font-display font-bold text-[#FFF3C4] cursor-pointer"
              >
                <Settings size={11} strokeWidth={2.4} />
                <span>{b.settingsBtn}</span>
              </button>
            </div>
          </div>

          {pairedDevices.length === 0 ? (
            <p className="text-[10px] text-[#E6DEC8]/85 leading-snug py-1">
              {b.noPairedDevices}
            </p>
          ) : (
            <div className="max-h-28 overflow-y-auto flex flex-col gap-1 pr-0.5">
              {pairedDevices.map((d) => (
                <button
                  key={d.address}
                  type="button"
                  onClick={() => onConnectDevice(d)}
                  className="w-full flex items-center justify-between gap-2 rounded-xl bg-[#2A1D16] hover:bg-[#3A2B20] border border-[#62B6FF]/35 px-2.5 py-1.5 text-left cursor-pointer transition-colors"
                >
                  <span className="font-display text-xs font-bold text-[#FFFDF5] truncate">
                    {d.name}
                  </span>
                  <span className="text-[10px] font-mono text-[#9FD6FF]/80 shrink-0">
                    {d.address.slice(-5)}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
