import { describe, expect, it } from 'vitest';
import { fetchDesktopModules, safeHttpsUrl } from './desktopRepo.ts';

function version(overrides: Record<string, unknown> = {}) {
  return {
    url: 'https://download.openshock.org/m.zip',
    sha256Hash: 'ABC',
    changelogUrl: null,
    releaseUrl: 'https://github.com/OpenShock/ShockOSC/releases/tag/1.0.0',
    ...overrides,
  };
}

function module(overrides: Record<string, unknown> = {}) {
  return {
    name: 'ShockOSC',
    description: 'desc',
    sourceUrl: 'https://github.com/OpenShock/ShockOSC',
    iconUrl: 'https://openshock.org/icons/ShockOSC.svg',
    versions: { '1.0.0': version() },
    ...overrides,
  };
}

function mockFetch(body: unknown, status = 200): typeof fetch {
  return (async () => new Response(JSON.stringify(body), { status })) as typeof fetch;
}

describe('safeHttpsUrl', () => {
  it('accepts absolute https URLs', () => {
    expect(safeHttpsUrl('https://openshock.org/a')).toBe('https://openshock.org/a');
  });

  it.each([
    'javascript:alert(1)',
    'JaVaScRiPt:alert(1)',
    'data:text/html,<script>alert(1)</script>',
    'http://openshock.org',
    '//evil.example',
    '/relative',
    '',
    42,
    null,
    undefined,
  ])('rejects %s', (value) => {
    expect(safeHttpsUrl(value)).toBeNull();
  });
});

describe('fetchDesktopModules', () => {
  it('parses modules and sorts them by name', async () => {
    const mods = await fetchDesktopModules(
      mockFetch({ modules: { b: module({ name: 'Zeta' }), a: module({ name: 'Alpha' }) } })
    );
    expect(mods.map((m) => m.id)).toEqual(['a', 'b']);
  });

  it('drops modules whose source link is not https', async () => {
    const mods = await fetchDesktopModules(
      mockFetch({
        modules: {
          evil: module({ sourceUrl: 'javascript:alert(document.domain)' }),
          ok: module(),
        },
      })
    );
    expect(mods.map((m) => m.id)).toEqual(['ok']);
  });

  it('blanks an unsafe icon instead of rendering it', async () => {
    const [mod] = await fetchDesktopModules(
      mockFetch({ modules: { m: module({ iconUrl: 'data:image/svg+xml,<svg/>' }) } })
    );
    expect(mod?.iconUrl).toBe('');
  });

  it('skips versions with unsafe download links', async () => {
    const [mod] = await fetchDesktopModules(
      mockFetch({
        modules: {
          m: module({
            versions: {
              '9.9.9': version({ url: 'http://download.openshock.org/m.zip' }),
              '1.0.0': version(),
            },
          }),
        },
      })
    );
    expect(Object.keys(mod?.versions ?? {})).toEqual(['1.0.0']);
    expect(mod?.latestVersion).toBe('1.0.0');
  });

  it('prefers stable releases over pre-releases of the same version', async () => {
    const [mod] = await fetchDesktopModules(
      mockFetch({
        modules: {
          m: module({
            versions: {
              '3.0.0-rc.5': version(),
              '3.0.0': version(),
              '3.0.0-rc.10': version(),
              '2.9.0': version(),
            },
          }),
        },
      })
    );
    expect(mod?.latestVersion).toBe('3.0.0');
  });

  it('orders numeric pre-release segments numerically', async () => {
    const [mod] = await fetchDesktopModules(
      mockFetch({
        modules: { m: module({ versions: { '3.0.0-rc.5': version(), '3.0.0-rc.10': version() } }) },
      })
    );
    expect(mod?.latestVersion).toBe('3.0.0-rc.10');
  });

  it('throws on HTTP errors', async () => {
    await expect(fetchDesktopModules(mockFetch({}, 503))).rejects.toThrow('503');
  });

  it('throws on a malformed payload', async () => {
    await expect(fetchDesktopModules(mockFetch({ modules: [] }))).rejects.toThrow(
      'unexpected payload'
    );
  });
});
