// O medidor de velocidade do 3D, sem navegador: engasgo de carga não embaça o celular bom, e o aparelho fraco cai logo para as imagens fixas.
import assert from 'node:assert/strict';
import {medidor} from '../cenas/medidor.js';
/** Roda "segundos" de quadros a "qps" por segundo, com os engasgos [quando, duração] em ms, e devolve a densidade final e quando caiu. */
function roda(qps, segundos, engasgos = [], lim = 1.25) {
  let caiu = null, t = 1; const m = medidor({lim, vale: () => true, muda: l => { lim = l; }, cai: () => { caiu ??= t; }}), l = [...engasgos];
  while (t < segundos * 1000 && !caiu) { m.conta(t); t += 1000 / qps; if (l.length && t >= l[0][0]) t += l.shift()[1]; }
  return {lim, caiu};
}
export function testaMedidor() {
  assert.deepEqual(roda(60, 12), {lim: 2, caiu: null}, 'o celular bom sobe para a densidade 2');
  for (const g of [[[500, 850]], [[300, 500], [900, 320]], [[2500, 600]], [[500, 850], [4000, 700]]]) assert.deepEqual(roda(60, 15, g), {lim: 2, caiu: null}, `um engasgo não embaça: ${JSON.stringify(g)}`);
  const f = roda(10, 20); assert.ok(f.caiu && f.caiu < 6000, `o fraco cai em menos de 6 s: ${f.caiu}`);
  assert.deepEqual(roda(22, 20), {lim: .75, caiu: null}, 'o mediano baixa a densidade e fica com o 3D');
}
if (process.argv[1] === import.meta.filename) { testaMedidor(); console.log('ok: o medidor do 3D'); }
