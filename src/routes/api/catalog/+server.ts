import { parseCatalog, type Snapshot } from '#lib/catalog.js';
import { json } from '@sveltejs/kit';
import registry from '../../../../catalog/registry.json';
export const prerender = false;
const files = import.meta.glob('../../../../catalog/{samples,vendor-template}/*.json', {
  eager: true,
  import: 'default',
});
const cache = new Map<string, Snapshot & { checked: number }>();
async function readRepo(repo: string) {
  if (!/^[\w-]+\/[\w-][\w.-]*$/.test(repo)) throw Error('Invalid GitHub repository');
  const response = await fetch('https://raw.githubusercontent.com/' + repo + '/main/catalog.json', {
    redirect: 'error',
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok || !response.body) throw Error('Catalog unavailable');
  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let raw = '',
    size = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > 128000) {
      await reader.cancel();
      throw Error('Catalog too large');
    }
    raw += decoder.decode(value, { stream: true });
  }
  return JSON.parse(raw + decoder.decode());
}
async function loadSeller({ name, file, repo }: { name: string; file?: string; repo?: string }) {
  const previous = cache.get(name);
  const checked = Date.now();
  if (previous && checked - previous.checked < 300000) return previous;
  let snapshot: Snapshot;
  try {
    const data = parseCatalog(repo ? await readRepo(repo) : files['../../../../catalog/' + file]);
    if (data.vendor !== name) throw Error('Seller name mismatch');
    snapshot = { data, good: checked, failed: false };
  } catch {
    snapshot = { ...previous, failed: true };
  }
  cache.set(name, { ...snapshot, checked });
  return snapshot;
}
export async function GET() {
  return json(await Promise.all(registry.map(loadSeller)), {
    headers: { 'Cache-Control': 'public, max-age=60' },
  });
}
