import '@testing-library/jest-dom/vitest';

// jsdom implements none of the layout/paint APIs the landing page leans on.
// Stub just enough for components to mount; nothing here is asserted on.
if (typeof window !== 'undefined') {
  globalThis.ResizeObserver ??= class {
    observe() {}
    unobserve() {}
    disconnect() {}
  };

  // Never reports an intersection, so lazily loaded content (the 3D hub viewer) stays unloaded.
  globalThis.IntersectionObserver ??= class {
    readonly root = null;
    readonly rootMargin = '';
    readonly thresholds = [];
    observe() {}
    unobserve() {}
    disconnect() {}
    takeRecords() {
      return [];
    }
  } as unknown as typeof IntersectionObserver;

  // Report `prefers-reduced-motion: reduce` (and no other match) so animated
  // components such as ElectricBackground take their static path.
  window.matchMedia ??= (query: string) =>
    ({
      matches: query.includes('prefers-reduced-motion: reduce'),
      media: query,
      onchange: null,
      addListener() {},
      removeListener() {},
      addEventListener() {},
      removeEventListener() {},
      dispatchEvent: () => false,
    }) as MediaQueryList;

  // jsdom's getContext() returns null and logs "not implemented"; hand back a
  // context whose every method is a no-op instead.
  HTMLCanvasElement.prototype.getContext = function () {
    return new Proxy({}, { get: () => () => {} });
  } as unknown as HTMLCanvasElement['getContext'];
}
