// A impressão digital do código das cenas (cenas/*.js), para saber se o assets/cenas.js saiu dele.
import fs from 'node:fs';
import path from 'node:path';
import {createHash} from 'node:crypto';
const PASTA = path.resolve(import.meta.dirname, '../../cenas');
export function digital() { const h = createHash('sha256'); for (const f of fs.readdirSync(PASTA).filter(f => f.endsWith('.js')).sort()) h.update(f).update(fs.readFileSync(path.join(PASTA, f))); return h.digest('hex').slice(0, 16); }
