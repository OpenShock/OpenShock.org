import { readFileSync } from 'node:fs';
import validate from './validate.mjs';
validate(JSON.parse(readFileSync(new URL('./catalog.json', import.meta.url), 'utf8')));
console.log('Catalog valid');
