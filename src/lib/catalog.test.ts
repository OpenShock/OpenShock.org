import { expect, it } from 'vitest';
import sample from '../../catalog/vendor-template/catalog.json';
import { offers, parseCatalog } from './catalog.js';
const data = parseCatalog(sample);
const snapshot = { data, good: 0, failed: false };
it('limits order quantities and respects seller pauses', () => {
  expect(offers(snapshot, 0)[0].limit).toBe(8);
  for (const stock of [0, 2]) {
    const products = [{ ...data.products[0], stock }];
    expect(offers({ ...snapshot, data: { ...data, products } }, 0)[0].limit).toBe(stock);
  }
  expect(offers({ ...snapshot, data: { ...data, paused: true } }, 0).every((p) => !p.limit)).toBe(
    true
  );
});
it('disables stale listings after half an hour and removes them after a day', () => {
  const stale = { ...snapshot, failed: true };
  expect(offers(stale, 29 * 60000)[0].limit).toBe(8);
  expect(offers(stale, 30 * 60000)[0].limit).toBe(0);
  expect(offers(stale, 86400000)).toEqual([]);
});
it('rejects unsafe links, ambiguous IDs and invalid prices', () => {
  const item = data.products[0];
  for (const products of [
    [{ ...item, url: 'javascript:alert(1)' }],
    [item, item],
    [{ ...item, price: -5 }],
  ]) {
    expect(() => parseCatalog({ ...data, products })).toThrow();
  }
});
