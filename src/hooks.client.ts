import { getLocale, setLocale } from '#lib/paraglide/runtime.js';
import { initCoreI18n } from '@openshock/svelte-core/i18n';

// svelte-core renders strings of its own from its own catalog. Point its runtime at ours before
// anything renders, so they follow the same locale as the app's messages.
initCoreI18n({ getLocale, setLocale });
