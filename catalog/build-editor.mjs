import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises';
import validateCatalog from './vendor-template/validate.mjs';
const here = (path) => new URL(path, import.meta.url);
const example = validateCatalog(
  JSON.parse(await readFile(here('vendor-template/catalog.json'), 'utf8'))
);
await mkdir(here('pages/'), { recursive: true });
await copyFile(here('editor.html'), here('pages/index.html'));
await copyFile(here('style.css'), here('pages/style.css'));
// Classic scripts also work when opening the generated editor directly from disk.
await writeFile(here('pages/validate.js'), validateCatalog.toString());
await writeFile(here('pages/examples.js'), 'const examples = ' + JSON.stringify([example]));
