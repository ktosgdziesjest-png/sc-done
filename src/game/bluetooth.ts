import { Capacitor, registerPlugin } from '@capacitor/core';
import type { PluginListenerHandle } from '@capacitor/core';
import {
  CitrusType,
  EnemyKind,
  BossId,
  FunnyHatId,
  GamePhase,
  PickupItem,
  Projectile,
  SkinId,
  TileType,
} from './types';

export const BT_PROTOCOL_VERSION = 1;
export const BT_SERVICE_UUID = '7c1e9b20-4f3a-4d1c-9e6b-2a5f8c3d1e42';
export const BT_TX_CHAR_UUID = '7c1e9b21-4f3a-4d1c-9e6b-2a5f8c3d1e42';
export const BT_RX_CHAR_UUID = '7c1e9b22-4f3a-4d1c-9e6b-2a5f8c3d1e42';
export const BT_MAX_LINE_BYTES = 65536;

export type BtRole = 'host' | 'guest';

export type BtStatus =
  | 'idle'
  | 'hosting'
  | 'connecting'
  | 'connected'
  | 'error';

export type BtTransportKind = 'native' | 'web-client' | 'unsupported';

export interface BtDevice {
  name: string;
  address: string;
}

export interface BtInputPayload {
  /** -1, 0, 1 */
  mx: number;
  /** -1, 0, 1 */
  my: number;
  /** jump held */
  jh: boolean;
  /** jump pressed (edge latched) */
  jp: boolean;
  /** action pressed (edge latched) */
  ap: boolean;
  seq: number;
}

export interface BtPlayerSnap {
  id: 1 | 2;
  skin: SkinId;
  x: number;
  y: number;
  vx: number;
  vy: number;
  f: 1 | -1;
  hp: number;
  mhp: number;
  g: boolean;
  il: boolean;
  iw: boolean;
  it: number;
  hf: number;
  wd: number;
  sx: number;
  sy: number;
  idT: number;
  ap: CitrusType | null;
  pt: number;
  pm: number;
  pft: number;
  pfc: string | null;
  sa: boolean;
  ck: 'turnip' | 'enemy' | null;
  b: boolean;
  bt: number;
  c: number;
  ch: number;
  sc: number;
  co: number;
  ct: number;
  al: boolean;
  h: FunnyHatId | null;
  hl: number;
}

export interface BtEnemySnap {
  id: number;
  k: EnemyKind;
  bi?: BossId;
  x: number;
  y: number;
  w: number;
  h: number;
  vx: number;
  vy: number;
  hp: number;
  mhp: number;
  f: 1 | -1;
  st: 'patrol' | 'windup' | 'attack' | 'stunned' | 'ko';
  tm: number;
  hf: number;
  wd: number;
}

export interface BtPickupSnap {
  id: number;
  k: PickupItem['kind'];
  hi?: FunnyHatId;
  x: number;
  y: number;
  w: number;
  h: number;
  bp: number;
  g: boolean;
}

export interface BtProjectileSnap {
  id: number;
  k: Projectile['kind'];
  oi: number | 'enemy';
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  sp: number;
}

export interface BtPlatformSnap {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  vx: number;
  vy: number;
}

export interface BtTileChange {
  c: number;
  r: number;
  t: TileType;
}

export interface BtWorldSnapshot {
  v: number;
  li: number;
  ph: GamePhase;
  el: number;
  wt: number;
  dtk: number;
  mrx: number;
  tr: number;
  tt: string;
  ns: SkinId | null;
  bs: number;
  p: BtPlayerSnap[];
  e: BtEnemySnap[];
  pk: BtPickupSnap[];
  pr: BtProjectileSnap[];
  pl: BtPlatformSnap[];
  tp: number[];
  ru: string[];
  tc: BtTileChange[];
}

export type BtPacket =
  | {
      t: 'lobby';
      levelIndex: number;
      skinP1: SkinId;
      skinP2: SkinId;
      hostUnlocked?: number;
    }
  | {
      t: 'skin';
      playerId: 1 | 2;
      skin: SkinId;
    }
  | {
      t: 'start';
      levelIndex: number;
      skinP1: SkinId;
      skinP2: SkinId;
    }
  | {
      t: 'input';
      i: BtInputPayload;
    }
  | {
      t: 'state';
      s: BtWorldSnapshot;
    }
  | {
      t: 'pause';
      paused: boolean;
    }
  | {
      t: 'restart';
    }
  | {
      t: 'next';
      levelIndex: number;
    }
  | {
      t: 'title';
    }
  | {
      t: 'bye';
    };

export function sanitizeBtInput(raw: unknown): BtInputPayload {
  const obj = raw && typeof raw === 'object' ? (raw as Record<string, unknown>) : {};
  const rawMx = Number(obj.mx);
  const rawMy = Number(obj.my);
  const rawSeq = Number(obj.seq);
  return {
    mx: Number.isFinite(rawMx) ? (rawMx > 0.2 ? 1 : rawMx < -0.2 ? -1 : 0) : 0,
    my: Number.isFinite(rawMy) ? (rawMy > 0.2 ? 1 : rawMy < -0.2 ? -1 : 0) : 0,
    jh: Boolean(obj.jh),
    jp: Boolean(obj.jp),
    ap: Boolean(obj.ap),
    seq: Number.isFinite(rawSeq) && rawSeq >= 0 ? Math.floor(rawSeq) : 0,
  };
}

export function encodeBtPacket(packet: BtPacket): string {
  return JSON.stringify(packet) + '\n';
}

export function decodeBtPacket(rawLine: string): BtPacket | null {
  if (typeof rawLine !== 'string') return null;
  const trimmed = rawLine.trim();
  if (!trimmed || trimmed.length > BT_MAX_LINE_BYTES) return null;
  let parsed: unknown;
  try {
    parsed = JSON.parse(trimmed);
  } catch {
    return null;
  }
  if (!parsed || typeof parsed !== 'object') return null;
  const obj = parsed as Record<string, unknown>;
  switch (obj.t) {
    case 'lobby':
      if (
        typeof obj.levelIndex !== 'number' ||
        typeof obj.skinP1 !== 'string' ||
        typeof obj.skinP2 !== 'string'
      ) {
        return null;
      }
      return {
        t: 'lobby',
        levelIndex: Math.max(0, Math.floor(obj.levelIndex)),
        skinP1: obj.skinP1 as SkinId,
        skinP2: obj.skinP2 as SkinId,
        hostUnlocked:
          typeof obj.hostUnlocked === 'number'
            ? Math.max(0, Math.floor(obj.hostUnlocked))
            : undefined,
      };
    case 'skin':
      if ((obj.playerId !== 1 && obj.playerId !== 2) || typeof obj.skin !== 'string') {
        return null;
      }
      return {
        t: 'skin',
        playerId: obj.playerId,
        skin: obj.skin as SkinId,
      };
    case 'start':
      if (
        typeof obj.levelIndex !== 'number' ||
        typeof obj.skinP1 !== 'string' ||
        typeof obj.skinP2 !== 'string'
      ) {
        return null;
      }
      return {
        t: 'start',
        levelIndex: Math.max(0, Math.floor(obj.levelIndex)),
        skinP1: obj.skinP1 as SkinId,
        skinP2: obj.skinP2 as SkinId,
      };
    case 'input':
      return {
        t: 'input',
        i: sanitizeBtInput(obj.i),
      };
    case 'state': {
      const s = obj.s;
      if (!s || typeof s !== 'object') return null;
      const snap = s as Record<string, unknown>;
      if (
        snap.v !== BT_PROTOCOL_VERSION ||
        !Array.isArray(snap.p) ||
        !Array.isArray(snap.e) ||
        typeof snap.li !== 'number' ||
        typeof snap.ph !== 'string'
      ) {
        return null;
      }
      return {
        t: 'state',
        s: snap as unknown as BtWorldSnapshot,
      };
    }
    case 'pause':
      return { t: 'pause', paused: Boolean(obj.paused) };
    case 'restart':
      return { t: 'restart' };
    case 'next':
      if (typeof obj.levelIndex !== 'number') return null;
      return { t: 'next', levelIndex: Math.max(0, Math.floor(obj.levelIndex)) };
    case 'title':
      return { t: 'title' };
    case 'bye':
      return { t: 'bye' };
    default:
      return null;
  }
}

export function createLineBuffer(
  onLine: (line: string) => void,
  maxBytes = BT_MAX_LINE_BYTES
): { push: (chunk: string) => void; reset: () => void } {
  let buffer = '';
  return {
    push(chunk: string) {
      if (!chunk) return;
      buffer += chunk;
      let idx = buffer.indexOf('\n');
      while (idx !== -1) {
        const line = buffer.slice(0, idx);
        buffer = buffer.slice(idx + 1);
        if (line.length > 0 && line.length <= maxBytes) {
          onLine(line);
        }
        idx = buffer.indexOf('\n');
      }
      if (buffer.length > maxBytes) {
        buffer = '';
      }
    },
    reset() {
      buffer = '';
    },
  };
}

// --- Native Capacitor Android Bluetooth Classic RFCOMM plugin interface ---
interface CapibaraBluetoothPlugin {
  isAvailable(): Promise<{ supported: boolean; enabled: boolean; permissionGranted: boolean }>;
  getPairedDevices(): Promise<{ devices: BtDevice[] }>;
  requestBluetoothPermissions(): Promise<{ granted: boolean }>;
  openBluetoothSettings(): Promise<void>;
  startHost(): Promise<{ started: boolean }>;
  connect(options: { address: string }): Promise<{ connected: boolean; name?: string }>;
  send(options: { data: string }): Promise<void>;
  disconnect(): Promise<void>;
  addListener(
    eventName: 'connected',
    listener: (info: { name: string; address: string; role: BtRole }) => void
  ): Promise<PluginListenerHandle>;
  addListener(
    eventName: 'disconnected',
    listener: (info: { reason?: string }) => void
  ): Promise<PluginListenerHandle>;
  addListener(
    eventName: 'message',
    listener: (info: { data: string }) => void
  ): Promise<PluginListenerHandle>;
  addListener(
    eventName: 'error',
    listener: (info: { message: string }) => void
  ): Promise<PluginListenerHandle>;
}

const NativeBt = registerPlugin<CapibaraBluetoothPlugin>('CapibaraBluetooth');

// --- Minimal Web Bluetooth type guards (GATT Central client only) ---
interface WebBtCharacteristic {
  writeValueWithoutResponse?: (data: BufferSource) => Promise<void>;
  writeValue: (data: BufferSource) => Promise<void>;
  startNotifications: () => Promise<WebBtCharacteristic>;
  addEventListener: (type: string, listener: (e: Event) => void) => void;
  value?: DataView;
}

interface WebBtServer {
  connected: boolean;
  disconnect: () => void;
  getPrimaryService: (uuid: string) => Promise<{
    getCharacteristic: (uuid: string) => Promise<WebBtCharacteristic>;
  }>;
}

interface WebBtDevice {
  name?: string;
  gatt?: {
    connected: boolean;
    connect: () => Promise<WebBtServer>;
    disconnect: () => void;
  };
  addEventListener: (type: string, listener: () => void) => void;
}

interface WebBtNavigator {
  bluetooth?: {
    requestDevice: (options: {
      filters?: Array<{ services?: string[] }>;
      optionalServices?: string[];
    }) => Promise<WebBtDevice>;
  };
}

export function isNativeBluetoothAvailable(): boolean {
  try {
    return (
      Capacitor.isNativePlatform() &&
      Capacitor.getPlatform() === 'android' &&
      Capacitor.isPluginAvailable('CapibaraBluetooth')
    );
  } catch {
    return false;
  }
}

export function isWebBluetoothSupported(): boolean {
  if (typeof navigator === 'undefined') return false;
  return typeof (navigator as unknown as WebBtNavigator).bluetooth?.requestDevice === 'function';
}

export function getBtTransportKind(): BtTransportKind {
  if (isNativeBluetoothAvailable()) return 'native';
  if (isWebBluetoothSupported()) return 'web-client';
  return 'unsupported';
}

export interface BtCallbacks {
  onStatus: (status: BtStatus, role: BtRole | null, peerName: string, error?: string) => void;
  onPacket: (packet: BtPacket) => void;
  onDisconnect: (reason?: string) => void;
}

export class BluetoothMultiplayerService {
  private callbacks: BtCallbacks;
  private role: BtRole | null = null;
  private status: BtStatus = 'idle';
  private peerName = '';
  private nativeListeners: PluginListenerHandle[] = [];
  private nativeReady = false;
  private nativeListenersPromise: Promise<void> | null = null;
  private lineBuffer = createLineBuffer((line) => {
    const packet = decodeBtPacket(line);
    if (packet) {
      this.callbacks.onPacket(packet);
    }
  });

  // Web Bluetooth client handles
  private webDevice: WebBtDevice | null = null;
  private webTxChar: WebBtCharacteristic | null = null;
  private webEncoder = typeof TextEncoder !== 'undefined' ? new TextEncoder() : null;
  private webDecoder = typeof TextDecoder !== 'undefined' ? new TextDecoder() : null;
  private sendingQueue: Promise<void> = Promise.resolve();
  private webStateInFlight = false;
  private pendingNativeState = 0;

  constructor(callbacks: BtCallbacks) {
    this.callbacks = callbacks;
  }

  getTransport(): BtTransportKind {
    return getBtTransportKind();
  }

  getStatus(): BtStatus {
    return this.status;
  }

  getRole(): BtRole | null {
    return this.role;
  }

  private setStatus(status: BtStatus, role: BtRole | null, peerName: string, error?: string) {
    this.status = status;
    this.role = role;
    this.peerName = peerName;
    this.callbacks.onStatus(status, role, peerName, error);
  }

  private async ensureNativeListeners(): Promise<void> {
    if (this.nativeReady || !isNativeBluetoothAvailable()) return;
    if (this.nativeListenersPromise) return this.nativeListenersPromise;

    this.nativeListenersPromise = (async () => {
      const added: PluginListenerHandle[] = [];
      try {
        added.push(
          await NativeBt.addListener('connected', (info) => {
            this.lineBuffer.reset();
            this.setStatus('connected', info.role, info.name || info.address || 'Bluetooth');
          })
        );
        added.push(
          await NativeBt.addListener('disconnected', (info) => {
            this.lineBuffer.reset();
            this.setStatus('idle', null, '');
            this.callbacks.onDisconnect(info?.reason);
          })
        );
        added.push(
          await NativeBt.addListener('message', (info) => {
            if (info?.data) {
              this.lineBuffer.push(info.data);
            }
          })
        );
        added.push(
          await NativeBt.addListener('error', (info) => {
            this.setStatus('error', null, '', info?.message || 'Bluetooth error');
          })
        );
        this.nativeListeners.push(...added);
        this.nativeReady = true;
      } catch (err) {
        for (const h of added) {
          try {
            await h.remove();
          } catch {
            // ignore cleanup errors
          }
        }
        this.nativeReady = false;
        throw err;
      } finally {
        this.nativeListenersPromise = null;
      }
    })();

    return this.nativeListenersPromise;
  }

  async checkNativeAvailability(): Promise<{
    supported: boolean;
    enabled: boolean;
    permissionGranted: boolean;
  }> {
    if (!isNativeBluetoothAvailable()) {
      return { supported: false, enabled: false, permissionGranted: false };
    }
    try {
      await this.ensureNativeListeners();
      return await NativeBt.isAvailable();
    } catch {
      return { supported: false, enabled: false, permissionGranted: false };
    }
  }

  async requestPermissions(): Promise<boolean> {
    if (!isNativeBluetoothAvailable()) return false;
    try {
      const res = await NativeBt.requestBluetoothPermissions();
      return Boolean(res.granted);
    } catch {
      return false;
    }
  }

  async openSettings(): Promise<void> {
    if (!isNativeBluetoothAvailable()) return;
    try {
      await NativeBt.openBluetoothSettings();
    } catch {
      // ignore
    }
  }

  async getPairedDevices(): Promise<BtDevice[]> {
    if (!isNativeBluetoothAvailable()) return [];
    try {
      await this.ensureNativeListeners();
      const res = await NativeBt.getPairedDevices();
      return Array.isArray(res.devices) ? res.devices : [];
    } catch {
      return [];
    }
  }

  async startHost(): Promise<boolean> {
    if (!isNativeBluetoothAvailable()) {
      this.setStatus('error', null, '', 'host_requires_android');
      return false;
    }
    try {
      await this.ensureNativeListeners();
      const perm = await NativeBt.requestBluetoothPermissions();
      if (!perm.granted) {
        this.setStatus('error', null, '', 'permission_denied');
        return false;
      }
      const avail = await NativeBt.isAvailable();
      if (!avail.supported) {
        this.setStatus('error', null, '', 'bt_unsupported');
        return false;
      }
      if (!avail.enabled) {
        this.setStatus('error', null, '', 'bt_disabled');
        return false;
      }
      this.lineBuffer.reset();
      const res = await NativeBt.startHost();
      if (!res?.started) {
        if (this.status !== 'error') {
          this.setStatus('error', null, '', 'host_failed');
        }
        return false;
      }
      if (this.status !== 'connected') {
        this.setStatus('hosting', 'host', '');
      }
      return true;
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'host_failed';
      this.setStatus('error', null, '', msg);
      return false;
    }
  }

  async connectNative(device: BtDevice): Promise<boolean> {
    if (!isNativeBluetoothAvailable()) {
      this.setStatus('error', null, '', 'host_requires_android');
      return false;
    }
    try {
      await this.ensureNativeListeners();
      const perm = await NativeBt.requestBluetoothPermissions();
      if (!perm.granted) {
        this.setStatus('error', null, '', 'permission_denied');
        return false;
      }
      const avail = await NativeBt.isAvailable();
      if (!avail.enabled) {
        this.setStatus('error', null, '', 'bt_disabled');
        return false;
      }
      this.lineBuffer.reset();
      this.setStatus('connecting', 'guest', device.name || device.address);
      const res = await NativeBt.connect({ address: device.address });
      if (res.connected) {
        // Avoid double-triggering setStatus if native 'connected' event already fired first
        if (this.status !== 'connected') {
          this.setStatus('connected', 'guest', res.name || device.name || device.address);
        }
        return true;
      }
      this.setStatus('error', null, '', 'connect_failed');
      return false;
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'connect_failed';
      this.setStatus('error', null, '', msg);
      return false;
    }
  }

  async connectWebBluetooth(): Promise<boolean> {
    const bt = (navigator as unknown as WebBtNavigator).bluetooth;
    if (!bt) {
      this.setStatus('error', null, '', 'bt_unsupported');
      return false;
    }
    try {
      this.setStatus('connecting', 'guest', '');
      const device = await bt.requestDevice({
        filters: [{ services: [BT_SERVICE_UUID] }],
        optionalServices: [BT_SERVICE_UUID],
      });
      if (!device.gatt) {
        this.setStatus('error', null, '', 'connect_failed');
        return false;
      }
      device.addEventListener('gattserverdisconnected', () => {
        this.webDevice = null;
        this.webTxChar = null;
        this.lineBuffer.reset();
        this.setStatus('idle', null, '');
        this.callbacks.onDisconnect('gatt_disconnected');
      });
      const server = await device.gatt.connect();
      const service = await server.getPrimaryService(BT_SERVICE_UUID);
      const txChar = await service.getCharacteristic(BT_TX_CHAR_UUID);
      const rxChar = await service.getCharacteristic(BT_RX_CHAR_UUID);
      await rxChar.startNotifications();
      rxChar.addEventListener('characteristicvaluechanged', () => {
        const val = rxChar.value;
        if (!val || !this.webDecoder) return;
        const text = this.webDecoder.decode(val, { stream: true });
        this.lineBuffer.push(text);
      });
      this.webDevice = device;
      this.webTxChar = txChar;
      this.lineBuffer.reset();
      this.setStatus('connected', 'guest', device.name || 'Bluetooth');
      return true;
    } catch (err) {
      const name = err instanceof Error ? err.name : '';
      if (name === 'NotFoundError') {
        this.setStatus('idle', null, '');
        return false;
      }
      const msg = err instanceof Error ? err.message : 'connect_failed';
      this.setStatus('error', null, '', msg);
      return false;
    }
  }

  send(packet: BtPacket): void {
    if (this.status !== 'connected') return;
    const isState = packet.t === 'state';

    if (isNativeBluetoothAvailable()) {
      // Backpressure guard: skip stale world snapshots if >2 native sends are already queued
      if (isState && this.pendingNativeState >= 2) return;
      if (isState) this.pendingNativeState += 1;
      const encoded = encodeBtPacket(packet);
      void NativeBt.send({ data: encoded })
        .catch(() => {
          // Disconnect event will handle broken pipes
        })
        .finally(() => {
          if (isState && this.pendingNativeState > 0) this.pendingNativeState -= 1;
        });
      return;
    }

    if (this.webTxChar && this.webEncoder) {
      // Drop stale state snapshots while a previous BLE state chunked write is still transmitting
      if (isState && this.webStateInFlight) return;
      if (isState) this.webStateInFlight = true;
      const encoded = encodeBtPacket(packet);
      const bytes = this.webEncoder.encode(encoded);
      const chunkSize = 180;
      this.sendingQueue = this.sendingQueue
        .then(async () => {
          if (!this.webTxChar) return;
          for (let offset = 0; offset < bytes.length; offset += chunkSize) {
            const slice = bytes.slice(offset, offset + chunkSize);
            if (this.webTxChar.writeValueWithoutResponse) {
              await this.webTxChar.writeValueWithoutResponse(slice);
            } else {
              await this.webTxChar.writeValue(slice);
            }
          }
        })
        .catch(() => {
          // Ignore transient BLE write errors; disconnect handler handles link loss
        })
        .finally(() => {
          if (isState) this.webStateInFlight = false;
        });
    }
  }

  async disconnect(notifyPeer = true): Promise<void> {
    if (notifyPeer && this.status === 'connected') {
      try {
        this.send({ t: 'bye' });
      } catch {
        // ignore
      }
    }
    this.lineBuffer.reset();
    if (isNativeBluetoothAvailable()) {
      try {
        await NativeBt.disconnect();
      } catch {
        // ignore
      }
    }
    if (this.webDevice?.gatt?.connected) {
      try {
        this.webDevice.gatt.disconnect();
      } catch {
        // ignore
      }
    }
    this.webDevice = null;
    this.webTxChar = null;
    this.setStatus('idle', null, '');
  }

  async destroy(): Promise<void> {
    if (this.nativeListenersPromise) {
      try {
        await this.nativeListenersPromise;
      } catch {
        // ignore failed registration during teardown
      }
    }
    await this.disconnect(false);
    for (const h of this.nativeListeners) {
      try {
        await h.remove();
      } catch {
        // ignore
      }
    }
    this.nativeListeners = [];
    this.nativeReady = false;
  }
}
