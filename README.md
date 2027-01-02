# mopalu-website

O site de divulgação do Mopalu, um jogo original de bichinho virtual em pixel art: uma página só, em 8 idiomas, com cenas 3D feitas com a arte e o
mapa do próprio jogo. Joga-se só pelo aplicativo de Android, baixado daqui. Mora em `https://blushingmoonlight.github.io/mopalu-website/` e pode ir para um domínio próprio sem mudar nada
além do `config.js`. O jogo e o servidor ficam no `mopalu-sistema`.

## Como funciona

- **HTML estático.** O `scripts/montar/montar.mjs` junta o modelo (`modelo/pagina.mjs`) e os textos (`idiomas/*.json`) e escreve o site em `_site/`, que não entra no repositório: a publicação monta de novo.
- **Nada de fora:** sem cookie, sem contador, sem letra nem script de outro lugar. A política de segurança (CSP) está em cada página, por meta.
- **Sem JavaScript, a página continua inteira.** Com ele, entram os desfiles, o provador e o 3D.
- **O 3D entra por último** e só em aparelho que dá conta. Sem ele, ou com "reduzir movimento", ficam as imagens fixas.
- **O aplicativo** é servido de `baixar/`. A versão, o tamanho e o SHA-256 da página saem do próprio arquivo.

## Pastas

| Pasta ou arquivo | O que tem |
| --- | --- |
| `config.js` | O único lugar com endereços: o do site, o da privacidade do jogo, o do APK e o de contato |
| `modelo/pagina.mjs` | O HTML da página e da 404 |
| `idiomas/` | Os textos, um arquivo por idioma, com as mesmas chaves. O `do-jogo.json` traz as falas, as lendas e as festas tiradas das traduções do jogo |
| `assets/site.css`, `assets/site.js` | O visual e o que se mexe |
| `assets/arte/` | A arte tirada do jogo: `lacos/` (tiras de 12 ou 14 quadros), `telas/`, os moradores, as formas e a vitrine |
| `assets/fontes/`, `assets/marca/` | As letras (licença OFL, junto), o ícone e o cartão de compartilhar |
| `cenas/`, `assets/cenas*`, `assets/fixas/` | O 3D: o código (as ferramentas dele moram junto, em `cenas/ferramentas/`), o pacote pronto e as imagens fixas de cada cena |
| `baixar/` | O APK da versão atual, um só |
| `scripts/montar/` | O que monta o site, e a impressão digital do código das cenas |
| `scripts/conferir/` | A conferência leve, o SEO e o que roda todos os testes |
| `scripts/testes/` | Os testes, um por arquivo; o que eles têm em comum, em `apoio/` |
| `scripts/fotos/` | O que gera imagem: as seções, o cartão de compartilhar e, em `arte/`, a arte tirada do jogo |
| `scripts/dados/` | O que um script gera e outro lê: a referência do SEO |
| `SECURITY.md` | Como avisar, em particular, de uma falha de segurança |

## Comandos

| Comando | O que faz |
| --- | --- |
| `node scripts/montar/montar.mjs` | Monta o site em `_site/` |
| `node scripts/testes/apoio/servir.mjs 8080` | Serve o `_site/` como o GitHub Pages |
| `node scripts/conferir/verificar_site.mjs` | A conferência leve: links, idiomas, números, nomes proibidos, nada de fora, pesos e SEO |
| `node scripts/conferir/seo.mjs` | Só o SEO. Mudou de propósito um título, uma descrição ou um endereço: `--gravar`, no mesmo PR |
| `node scripts/conferir/testes_tela.mjs` | Todos os testes, um por vez |
| `node scripts/testes/cenas_medidor.mjs` | O medidor de velocidade do 3D, sem navegador |
| `node scripts/testes/pagina_telas.mjs` | Os testes de tela, no Chromium e no WebKit, nos 8 idiomas, de 320 a 1440 |
| `node scripts/fotos/secoes.mjs <pasta> en,pt 390x844,1280x800` | Fotografa cada seção |
| `node scripts/fotos/cartao.mjs` | Refaz a imagem de compartilhar |

Para os testes: `npm ci` e `npx playwright install chromium webkit`.

## Saiu uma versão nova do jogo

1. Troque o arquivo em `baixar/` e o nome dele no `config.js`.
2. Se mudou algum número (formas, ilhas, missões, lendas, móveis, moradores, idiomas), corrija os textos e a lista do `scripts/conferir/verificar_site.mjs`.
3. Se mudou a arte ou alguma fala, refaça com os scripts de `scripts/fotos/arte/`, que rodam dentro de uma cópia do `mopalu-sistema`: `lacos.mjs` (com cada lista
   `cenas-*.mjs`, pela variável `CENAS`, e a saída em `OUT`), `folhas.mjs`, `montar.py` e `frases.mjs`. Confira as imagens uma a uma: as cenas usam nomes de
   dentro do jogo, que mudam com ele.

## A página e as cenas 3D

- Mexeu em `cenas/`? `npm ci` e `sh cenas/ferramentas/montar.sh` refazem o `assets/cenas.js`; o `verificar_site.mjs` acusa o pacote que não saiu do código daqui.
- `cenas/entorno.js` é o mundo em volta: o chão lê o mapa do jogo (`entorno-mapa.png`, um ponto por quadro) e pinta com a arte dele (`entorno-chao.png`), nas 4 estações; as peças vêm do
  `entorno.json`. Mudou o mapa do jogo? Numa cópia do `mopalu-sistema`: `node cenas/ferramentas/entorno.mjs <cópia> dados.json` e `python3 cenas/ferramentas/entorno.py dados.json assets/cenas`.
- As pedras da praia, do farol e do costão ganham contorno e blocos com `python3 cenas/ferramentas/pedras.py assets/cenas`, depois de refazer o `ilha-praia.png` ou o `entorno-mapa.png`.
- A montanha fica atrás da cidade, na ponta do teleférico, e as ilhas ficam mais perto que no jogo. O resto está onde o mapa diz.
- O `cenas/medidor.js` decide a densidade do desenho. Aparelho que não dá conta (abaixo de 20 quadros por segundo por 3 segundos, já na densidade mínima, aonde chega em 1 a 4 segundos) volta sozinho para as imagens fixas.
- Cada seção com `data-cena` (`topo`, `mergulho`, `cidade`, `dia`, `casa`, `mundo` e `fundezas`) é a janela de uma cena. O `<canvas id="palco">` fica preso atrás da página.
- A página chama `MopaluCenas.iniciar({canvas, base})`. Quando o 3D põe a classe `cenas-vivas` no `<html>`, as imagens fixas (`.fixa`) somem sem mudar de lugar.
- Os controles são HTML (`data-controle`) e chegam por `MopaluCenas.controle(nome, valor)`: `hora` (6 a 22), `tempo` (`sol`, `chuva`, `neve`, `bravo`), `estacao`
  (`primavera`, `verao`, `outono`, `inverno`), `casa` (`comum`, `sonhos`) e `ilha`.
- Os botões acompanham o que a cena muda sozinha (evento `estado`): as ilhas passam e a neve traz o inverno. A última ilha é segredo: a legenda mostra `???`.
- Enquanto o 3D não chega (`espera-3d`), a imagem fixa do dia não é baixada; sem 3D, ela volta quando a pessoa chega perto.
- A página ouve `mopalu:cena` e `mopalu:lugar` (`{id, x, y}`), e escreve o nome do lugar no idioma dela.
- As imagens fixas saem de `node cenas/ferramentas/fixas.mjs`: `assets/fixas/<cena>-largo.webp` e `<cena>-alto.webp`, e o `aparelho.webp`, recortado, que no topo cabe inteiro embaixo do texto ou ao lado.

## Publicar e desfazer

O `publicar.yml` monta, confere e publica no GitHub Pages a cada Merge na `main`. Para desfazer, reverta o PR (botão **Revert**) e faça o Merge da reversão. Num repositório
novo, uma vez só: Settings › Pages › Source › **GitHub Actions**.

| Action | Quando roda | O que faz |
| --- | --- | --- |
| `conferir.yml` | Todo PR | A conferência leve, em segundos |
| `telas.yml` | O PR que mexe no que a pessoa vê, fora do rascunho | A conferência leve e, depois dela, os testes de tela |
| `publicar.yml` | Só no push da `main` | Monta, confere e publica |

## Direitos

Todos os direitos reservados. O código é público para leitura; não há licença de uso. O three.js (MIT, em `LICENCAS/`) e as letras (OFL, junto delas) têm as licenças
deles, e a página publica todas em `licencas.txt`.
