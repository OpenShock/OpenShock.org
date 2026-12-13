// usage: node run-in-blender.mjs <file.py>   -- runs Python in Blender via the Blender Lab MCP addon (:9876)
// The script may set `result = {...}`; stdout is captured too.
import fs from 'node:fs';
import net from 'node:net';
const code = fs.readFileSync(process.argv[2], 'utf8');
const s = net.connect(9876, '127.0.0.1', () =>
  s.write(JSON.stringify({ type: 'execute', code, strict_json: false }) + '\0')
);
let buf = '';
s.on('data', (d) => {
  buf += d;
  const i = buf.indexOf('\0');
  if (i < 0) return;
  const j = JSON.parse(buf.slice(0, i));
  if (j.stdout) process.stdout.write(j.stdout);
  if (j.stderr) process.stdout.write('[stderr] ' + j.stderr);
  if (j.status !== 'ok') console.log('ERROR:', j.message);
  else if (j.result && Object.keys(j.result).length) console.log(JSON.stringify(j.result, null, 1));
  s.end();
});
s.on('error', (e) => console.log('err', e.message));
s.setTimeout(600000, () => {
  console.log('timeout');
  s.destroy();
});
