const REPO_URL = 'https://repo.openshock.org/1';

export interface RepoModuleVersion {
  url: string;
  sha256Hash: string;
  changelogUrl: string | null;
  releaseUrl: string;
}

export interface RepoModule {
  id: string;
  name: string;
  description: string;
  sourceUrl: string;
  /** Empty when the repository did not provide a usable https: icon URL. */
  iconUrl: string;
  versions: Record<string, RepoModuleVersion>;
  /** Highest version, preferring stable releases over pre-releases. */
  latestVersion?: string;
}

function parseVersion(v: string): { nums: number[]; pre: string } {
  // Split on the FIRST hyphen only, so pre-releases like `rc-1` stay intact.
  const idx = v.indexOf('-');
  const core = idx === -1 ? v : v.slice(0, idx);
  const pre = idx === -1 ? '' : v.slice(idx + 1);
  const nums = core.split('.').map((n) => parseInt(n, 10) || 0);
  while (nums.length < 3) nums.push(0);
  return { nums, pre };
}

/** Compare two pre-release strings dot-segment by segment, numerically where possible. */
function comparePre(a: string, b: string): number {
  const as = a.split('.');
  const bs = b.split('.');
  for (let i = 0; i < Math.max(as.length, bs.length); i++) {
    const x = as[i];
    const y = bs[i];
    if (x === undefined) return -1; // a is a prefix of b -> lower precedence
    if (y === undefined) return 1;
    const xn = /^\d+$/.test(x);
    const yn = /^\d+$/.test(y);
    if (xn && yn) {
      const d = parseInt(x, 10) - parseInt(y, 10);
      if (d !== 0) return d;
    } else {
      const d = x.localeCompare(y);
      if (d !== 0) return d;
    }
  }
  return 0;
}

/** Semver-ish compare: a stable release ranks above a pre-release of the same core. */
function compareVersions(a: string, b: string): number {
  const pa = parseVersion(a);
  const pb = parseVersion(b);
  for (let i = 0; i < 3; i++) {
    if (pa.nums[i] !== pb.nums[i]) return pa.nums[i] - pb.nums[i];
  }
  if (!pa.pre && pb.pre) return 1;
  if (pa.pre && !pb.pre) return -1;
  return comparePre(pa.pre, pb.pre);
}

function pickLatestVersion(versions: string[]): string | undefined {
  if (versions.length === 0) return undefined;
  return [...versions].sort(compareVersions).at(-1);
}

const FETCH_TIMEOUT_MS = 10_000;

/**
 * Returns the URL if it is an absolute https: URL, otherwise null. Repository data ends up in
 * href/src attributes, so anything else (javascript:, data:, relative paths) is rejected.
 */
export function safeHttpsUrl(value: unknown): string | null {
  if (typeof value !== 'string') return null;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' ? url.href : null;
  } catch {
    return null;
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/** Validates one module entry from the repository, or returns null if it is unusable. */
function parseModule(id: string, raw: unknown): RepoModule | null {
  if (!isRecord(raw) || typeof raw.name !== 'string' || !isRecord(raw.versions)) return null;

  const sourceUrl = safeHttpsUrl(raw.sourceUrl);
  if (!sourceUrl) return null;

  const versions: Record<string, RepoModuleVersion> = {};
  for (const [version, v] of Object.entries(raw.versions)) {
    if (!isRecord(v)) continue;
    const url = safeHttpsUrl(v.url);
    const releaseUrl = safeHttpsUrl(v.releaseUrl);
    if (!url || !releaseUrl || typeof v.sha256Hash !== 'string') continue;
    versions[version] = {
      url,
      releaseUrl,
      sha256Hash: v.sha256Hash,
      changelogUrl: safeHttpsUrl(v.changelogUrl),
    };
  }

  return {
    id,
    name: raw.name,
    description: typeof raw.description === 'string' ? raw.description : '',
    sourceUrl,
    iconUrl: safeHttpsUrl(raw.iconUrl) ?? '',
    versions,
    latestVersion: pickLatestVersion(Object.keys(versions)),
  };
}

export async function fetchDesktopModules(fetchFn: typeof fetch = fetch): Promise<RepoModule[]> {
  const res = await fetchFn(REPO_URL, { signal: AbortSignal.timeout(FETCH_TIMEOUT_MS) });
  if (!res.ok) throw new Error(`Module repository responded with ${res.status}`);
  const data: unknown = await res.json();
  if (!isRecord(data) || !isRecord(data.modules)) {
    throw new Error('Module repository returned an unexpected payload');
  }
  return Object.entries(data.modules)
    .map(([id, mod]) => parseModule(id, mod))
    .filter((mod): mod is RepoModule => mod !== null)
    .sort((a, b) => a.name.localeCompare(b.name));
}
