// Copia o jogo de verdade para prova/jogo/, para a seção "Jogue aqui mesmo". Nunca edite a cópia à mão: rode isto a cada versão do jogo.
// Uso: node scripts/copiar-jogo.mjs /caminho/do/mopalu-sistema
// O que muda na cópia: sem o three.js (o jogo cai sozinho no aparelho em 2D, e a página não abre um segundo 3D), sem os ícones grandes, com a
// política de segurança que barra toda conversa com servidor e com o prova.js, que põe o jogo salvo de exemplo na memória.
import fs from 'node:fs';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
const REPO = process.argv[2], AQUI = path.resolve(import.meta.dirname, '..'), DEST = path.join(AQUI, 'prova/jogo');
if (!REPO || !fs.existsSync(path.join(REPO, 'jogo/index.html'))) { console.error('Diga a pasta do mopalu-sistema.'); process.exit(1); }
fs.rmSync(DEST, {recursive: true, force: true});
fs.cpSync(path.join(REPO, 'jogo'), DEST, {recursive: true, filter: f => !/\/(vendor|icones|privacidade\.(html|js)|manifesto\.json)$/.test(f)});
let html = fs.readFileSync(path.join(DEST, 'index.html'), 'utf8');
const troca = (de, por) => { if (!html.match(de)) throw new Error(`o index.html do jogo mudou: não achei ${de}`); html = html.replace(de, por); };
troca(/<link rel="icon"[^>]*>\n?/, '<link rel="icon" href="data:,">\n'); troca(/<link rel="apple-touch-icon"[^>]*>\n?/, ''); troca(/<link rel="manifest"[^>]*>\n?/, '');
troca(/<script src="vendor\/three[^"]*"><\/script>\n?/, '');
troca(/<meta charset="utf-8">/, `<meta charset="utf-8"><meta name="robots" content="noindex"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; font-src 'self'; img-src 'self' data: blob:; connect-src 'none'; media-src 'none'; base-uri 'none'; form-action 'none'"><script src="../prova.js"></script>`);
fs.writeFileSync(path.join(DEST, 'index.html'), html);
const versao = JSON.parse(fs.readFileSync(path.join(REPO, 'package.json'), 'utf8')).version;
let commit = ''; try { commit = execFileSync('git', ['-C', REPO, 'rev-parse', '--short', 'HEAD'], {encoding: 'utf8'}).trim(); } catch { /* sem git, fica só a versão */ }
fs.writeFileSync(path.join(AQUI, 'prova/versao.json'), JSON.stringify({versao, commit}) + '\n');
console.log(`Jogo ${versao} (${commit}) copiado para prova/jogo/.`);
