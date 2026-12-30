# mopalu-website

O site de divulgação do Mopalu, um jogo original de bichinho virtual em pixel art: uma página só, em 8 idiomas, com cenas 3D feitas com a arte do próprio jogo e um
pedaço do jogo de verdade para experimentar ali mesmo. Mora em `https://blushingmoonlight.github.io/mopalu-website/` e pode ir para um domínio próprio sem mudar nada
além do `config.js`. O jogo e o servidor ficam no `mopalu-sistema`.

## Como funciona

- **HTML estático.** O `scripts/montar.mjs` junta o modelo (`modelo/pagina.mjs`) e os textos (`idiomas/*.json`) e escreve o site em `_site/`, que não entra no repositório: a publicação monta de novo.
- **Nada de fora:** sem cookie, sem contador, sem letra nem script de outro lugar. A política de segurança (CSP) está em cada página, por meta.
- **Sem JavaScript, a página continua inteira.** Com ele, entram os desfiles, o provador, a prova do jogo e o 3D.
- **O 3D entra por último** e só em aparelho que dá conta. Sem ele, ou com "reduzir movimento", ficam as imagens fixas.
- **A prova do jogo** (`prova/`) é uma cópia do jogo com o salvo na memória: nada fica no aparelho e nenhuma conversa com servidor sai. Só carrega no toque.
- **O aplicativo** é servido de `baixar/`. A versão, o tamanho e o SHA-256 da página saem do próprio arquivo.

## Pastas

| Pasta ou arquivo | O que tem |
| --- | --- |
| `config.js` | O único lugar com endereços: o do site, o do jogo, o do APK e o de contato |
| `modelo/pagina.mjs` | O HTML da página e da 404 |
| `idiomas/` | Os textos, um arquivo por idioma, com as mesmas chaves. O `do-jogo.json` traz as falas, as lendas e as festas tiradas das traduções do jogo |
| `assets/site.css`, `assets/site.js` | O visual e o que se mexe |
| `assets/arte/` | A arte tirada do jogo: `lacos/` (tiras de 12 ou 14 quadros), `telas/`, os moradores, as formas e a vitrine |
| `assets/fontes/`, `assets/marca/` | As letras (licença OFL, junto), o ícone e o cartão de compartilhar |
| `cenas/`, `assets/cenas*`, `assets/fixas/` | O 3D: o código, o pacote pronto e as imagens fixas de cada cena |
| `prova/` | A cópia do jogo, o `prova.js` e a `versao.json`. Nunca edite a cópia à mão |
| `baixar/` | O APK da versão atual, um só |
| `scripts/`, `testes/` | O que monta, confere e testa |

## Comandos

| Comando | O que faz |
| --- | --- |
| `node scripts/montar.mjs` | Monta o site em `_site/` |
| `node scripts/servir.mjs 8080` | Serve o `_site/` como o GitHub Pages |
| `node scripts/verificar.mjs` | A conferência leve: links, idiomas, números, nomes proibidos, nada de fora e pesos |
| `node testes/telas.mjs` | Os testes de tela, no Chromium e no WebKit, nos 8 idiomas, de 320 a 1440 |
| `node testes/fotos.mjs <pasta> en,pt 390x844,1280x800` | Fotografa cada seção |
| `node testes/cartao.mjs` | Refaz a imagem de compartilhar |
| `node scripts/copiar-jogo.mjs <mopalu-sistema>` | Refaz a cópia do jogo da prova |

Para os testes: `npm ci` e `npx playwright install chromium webkit`.

## Saiu uma versão nova do jogo

1. Troque o arquivo em `baixar/` e o nome dele no `config.js`.
2. Rode o `scripts/copiar-jogo.mjs`.
3. Se mudou algum número (formas, ilhas, missões, lendas, móveis, moradores, idiomas), corrija os textos e a lista do `scripts/verificar.mjs`.
4. Se mudou a arte ou alguma fala, refaça com os scripts de `scripts/arte/`, que rodam dentro de uma cópia do `mopalu-sistema`: `lacos.mjs` (com cada lista
   `cenas-*.mjs`, pela variável `CENAS`), `folhas.mjs`, `montar.py` e `frases.mjs`.

## A página e as cenas 3D

- Mexeu em `cenas/`? `npm ci` e `sh cenas/ferramentas/montar.sh` refazem o `assets/cenas.js`; o `verificar.mjs` acusa o pacote que não saiu do código daqui.
- Aparelho que não dá conta (abaixo de 20 quadros por segundo por uns 6 segundos, já na densidade mínima) volta sozinho para as imagens fixas.
- Cada seção com `data-cena` (`topo`, `mergulho`, `cidade`, `dia`, `casa`, `mundo` e `fundezas`) é a janela de uma cena. O `<canvas id="palco">` fica preso atrás da página.
- A página chama `MopaluCenas.iniciar({canvas, base})`. Quando o 3D põe a classe `cenas-vivas` no `<html>`, as imagens fixas (`.fixa`) somem sem mudar de lugar.
- Os controles são HTML (`data-controle`) e chegam por `MopaluCenas.controle(nome, valor)`: `hora` (6 a 22), `tempo` (`sol`, `chuva`, `neve`, `bravo`), `estacao`
  (`primavera`, `verao`, `outono`, `inverno`), `casa` (`comum`, `sonhos`) e `ilha`.
- Os botões acompanham o que a cena muda sozinha (evento `estado`): as ilhas passam e a neve traz o inverno. A última ilha é segredo: a legenda mostra `???`.
- Enquanto o 3D não chega (`espera-3d`), a imagem fixa do dia não é baixada; sem 3D, ela volta quando a pessoa chega perto.
- A página ouve `mopalu:cena` e `mopalu:lugar` (`{id, x, y}`), e escreve o nome do lugar no idioma dela.
- `assets/fixas/<cena>-largo.webp` e `<cena>-alto.webp`, quando existem, tomam o lugar da imagem do topo, da cidade e do dia.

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
