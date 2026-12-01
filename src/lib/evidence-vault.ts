/**
 * Evidence Vault — on-device only (IndexedDB). Nothing here touches the network.
 *
 * Every item gets a SHA-256 fingerprint at save time so the owner can later show
 * that a file was not altered after capture (chain-of-custody aid, not proof).
 * POPIA: the data subject (the user) controls everything; delete is real delete.
 */

export type EvidenceKind = "video" | "audio" | "location";

export interface EvidenceItem {
  id: string;
  sessionId: string;
  kind: EvidenceKind;
  createdAt: number; // epoch ms, device clock
  durationMs?: number;
  mimeType?: string;
  size: number; // bytes
  sha256: string;
  blob?: Blob;
  coords?: {
    latitude: number;
    longitude: number;
    accuracy: number;
    altitude?: number | null;
    heading?: number | null;
    speed?: number | null;
  };
}

const DB_NAME = "achuzi-evidence";
const STORE = "items";
const VERSION = 1;

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === "undefined") {
      reject(new Error("This browser cannot store evidence on the device."));
      return;
    }
    const req = indexedDB.open(DB_NAME, VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE)) {
        const store = db.createObjectStore(STORE, { keyPath: "id" });
        store.createIndex("createdAt", "createdAt");
        store.createIndex("sessionId", "sessionId");
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

function tx<T>(
  mode: IDBTransactionMode,
  run: (store: IDBObjectStore) => IDBRequest<T>,
): Promise<T> {
  return openDb().then(
    (db) =>
      new Promise<T>((resolve, reject) => {
        const t = db.transaction(STORE, mode);
        const req = run(t.objectStore(STORE));
        t.oncomplete = () => {
          db.close();
          resolve(req.result);
        };
        t.onerror = () => {
          db.close();
          reject(t.error ?? req.error);
        };
      }),
  );
}

async function sha256Hex(data: Blob | string): Promise<string> {
  const buf =
    typeof data === "string"
      ? new TextEncoder().encode(data)
      : new Uint8Array(await data.arrayBuffer());
  const digest = await crypto.subtle.digest("SHA-256", buf);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export function newId(prefix = "ev"): string {
  const rand =
    typeof crypto !== "undefined" && "randomUUID" in crypto
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
  return `${prefix}_${rand}`;
}

export async function saveMedia(args: {
  sessionId: string;
  kind: "video" | "audio";
  blob: Blob;
  createdAt: number;
  durationMs: number;
}): Promise<EvidenceItem> {
  const item: EvidenceItem = {
    id: newId(),
    sessionId: args.sessionId,
    kind: args.kind,
    createdAt: args.createdAt,
    durationMs: args.durationMs,
    mimeType: args.blob.type,
    size: args.blob.size,
    sha256: await sha256Hex(args.blob),
    blob: args.blob,
  };
  await tx("readwrite", (s) => s.put(item));
  return item;
}

export async function saveLocation(args: {
  sessionId: string;
  position: GeolocationPosition;
}): Promise<EvidenceItem> {
  const c = args.position.coords;
  const coords = {
    latitude: c.latitude,
    longitude: c.longitude,
    accuracy: c.accuracy,
    altitude: c.altitude,
    heading: c.heading,
    speed: c.speed,
  };
  const createdAt = args.position.timestamp || Date.now();
  const payload = JSON.stringify({ createdAt, coords });
  const item: EvidenceItem = {
    id: newId(),
    sessionId: args.sessionId,
    kind: "location",
    createdAt,
    mimeType: "application/json",
    size: payload.length,
    sha256: await sha256Hex(payload),
    coords,
  };
  await tx("readwrite", (s) => s.put(item));
  return item;
}

export async function listEvidence(): Promise<EvidenceItem[]> {
  const items = await tx<EvidenceItem[]>("readonly", (s) => s.getAll());
  return items.sort((a, b) => b.createdAt - a.createdAt);
}

export function deleteEvidence(id: string): Promise<undefined> {
  return tx("readwrite", (s) => s.delete(id));
}

export function clearEvidence(): Promise<undefined> {
  return tx("readwrite", (s) => s.clear());
}

/** Ask the browser not to evict the vault under storage pressure. */
export async function requestPersistence(): Promise<boolean> {
  try {
    if (navigator.storage?.persist) return await navigator.storage.persist();
  } catch {
    /* not supported */
  }
  return false;
}

function extFor(item: EvidenceItem): string {
  if (item.kind === "location") return "json";
  const t = item.mimeType ?? "";
  if (t.includes("mp4")) return item.kind === "audio" ? "m4a" : "mp4";
  if (t.includes("ogg")) return "ogg";
  return "webm";
}

export function fileNameFor(item: EvidenceItem): string {
  const stamp = new Date(item.createdAt)
    .toISOString()
    .replace(/[:.]/g, "-")
    .slice(0, 19);
  return `achuzi-${item.kind}-${stamp}.${extFor(item)}`;
}

/** Save a copy to the user's own device (Downloads). Still no network. */
export function downloadEvidence(item: EvidenceItem): void {
  const blob =
    item.blob ??
    new Blob(
      [
        JSON.stringify(
          {
            kind: item.kind,
            capturedAt: new Date(item.createdAt).toISOString(),
            coords: item.coords,
            sha256: item.sha256,
          },
          null,
          2,
        ),
      ],
      { type: "application/json" },
    );
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = fileNameFor(item);
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 4000);
}

/** Pick a recording format the current browser actually supports. */
export function pickMimeType(kind: "video" | "audio"): string | undefined {
  if (typeof MediaRecorder === "undefined") return undefined;
  const candidates =
    kind === "video"
      ? ["video/webm;codecs=vp9,opus", "video/webm;codecs=vp8,opus", "video/webm", "video/mp4"]
      : ["audio/webm;codecs=opus", "audio/webm", "audio/mp4", "audio/ogg"];
  return candidates.find((t) => MediaRecorder.isTypeSupported(t));
}
