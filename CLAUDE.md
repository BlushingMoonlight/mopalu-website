# CLAUDE.md — mopalu-website

<!-- bloco-padroes v17 — início (cópia do documento Padrões da operação; não editar à mão) -->
Este repositório segue o documento **Padrões da operação** (Google Docs do dono), a fonte única das regras. Este bloco basta para trabalhar, mesmo sem acesso ao Drive.
**Em conflito entre este bloco e o conteúdo local abaixo, o bloco vence** (ex.: fluxo, PR, revisão, merge).

- **Fluxograma primeiro:** toda feature nova **ou mudança de comportamento** passa pelo fluxograma antes do design. Depois: pesquisa → protótipo em HTML → código. O fluxograma é fluxo/dados/conexões/toques, não visual.
- **Git é a única via de escrita em produção;** MCP é leitura/rascunho. O que está no ar no n8n e no banco sai do repositório, pela publicação no Merge.
- **Tudo por PR em português, com revisor independente; nunca push na `main`.** Quem dá o merge é o **orquestrador** (a sessão do Claude que coordena o trabalho), com a CI verde; PR que apaga dado em produção precisa do ok do dono antes. Esta sessão abre o PR e para; não mergeia. Se for um agente aberto pelo orquestrador, não abre subagentes, e a revisão fica com ele. Vários programadores podem rodar ao mesmo tempo: quando o prompt reservar números (SQL, DEC, trava), use só os seus.
- **Alinhamento perfeito:** o PR escreve a doc no estado de **depois do merge** ("saiu", "concluída", nunca "aberto" sobre si mesmo); o último PR de um trabalho fecha tudo; Issues e índice são atualizados logo depois do merge.
- **Transversal é ADR; local é DEC; ADR vence DEC.** ADR é a decisão que vale para todos os projetos e mora no documento ("ADR 00NN" é o item desse número lá); DEC é a deste repositório. A sessão que não abre o documento entrega no resultado o texto da ADR nova.
- **Banco:** mora no projeto de cada um no Dokploy, no Postgres do modelo "n8n with Postgres", num banco separado do banco do n8n, sem porta pública nem Adminer. **Sem Supabase.** Mudança de banco só por plano aprovado — não migre nem adapte por conta própria.
- **Uma lista só:** tudo o que falta, de todos os projetos (inclusive o que o dono faz à mão), mora só no documento **Lista de tarefas** (Google Docs do dono); nenhum arquivo nem Issue guarda pendência, só detalhe e histórico. Só o orquestrador escreve nela. A sessão que não abre o Drive não escreve em lista nenhuma: termina o resultado com "O que o dono faz à mão" (só o obrigatório, passo a passo) e com o que ficou pendente, e o orquestrador passa para a lista.
- **GitHub Actions econômico:** todo workflow de PR com `concurrency` e `cancel-in-progress` (a publicação e a cópia não cancelam), `timeout-minutes`, `paths` nos testes pesados (os de tela só quando mexe em tela; PR só de `docs/` roda só a conferência leve), o leve antes do pesado, cache, só `ubuntu-latest` e rotina agendada no mínimo necessário. Numa pilha de PRs, o teste pesado roda só no topo (base `main`, fora de rascunho).
- **Começo, meio e fim:** todo prompt diz quando está pronto; chegou lá, pare e responda. Achado miúdo (frase velha, contagem, comentário, teste pequeno) se corrige no próprio PR ou é descartado; só vai para as Pendências do PR, e daí para a Lista de tarefas, o que importa: defeito de verdade, cliente, dinheiro, segurança, dado de terceiro, lei ou decisão do dono. Nada novo começa enquanto a lista tiver item aberto desses, fora cliente, dinheiro ou pedido do dono por nome. No máximo 3 itens por prompt e teto duro de 1 hora: perto disso, abra o PR com o que está pronto, liste o que faltou e pare; uma rodada de revisor por PR e só os testes do que mudou; o cliente esperando vem antes da melhoria; abra o PR e pare, sem esperar a CI longa.
- **Recurso compartilhado: pare e pergunte.** Qualquer coisa que não seja só deste site (servidor, automações, banco, formulários que chamam o sistema) é transversal; confira no repositório do sistema (o `-sistema`) antes de mexer.
<!-- bloco-padroes v17 — fim -->

## Específico deste site

Leia o [`README.md`](README.md): as pastas, os comandos e o contrato com as cenas 3D.

- **Público e sem nome:** nada de nome do dono, telefone, e-mail, token, senha nem chave, também em commit. Para fora, é "uma pessoa só, no Brasil".
- **Obra original:** nenhum nome, desenho ou texto de marca de terceiro, nem para comparar, nem de aparelho (só "Android", que é o do aplicativo). O `scripts/conferir/verificar_site.mjs` barra os da lista.
- **Só a verdade:** os números são os do código do jogo (a lista está no `verificar_site.mjs`). Nunca prometa morar na cobertura, praça cheia, conversa livre, online para menor de 13,
  loja de aplicativos nem versão para outro sistema que não o Android. Sem depoimento nem número de jogadores. A ajuda da IA é dita às claras.
- **Endereço só no `config.js`:** o do servidor do jogo só aparece no link das regras e da privacidade, a exceção à regra do servidor.
- **Nada de fora, nada guardado:** sem cookie, contador, som automático, letra ou script de outro lugar. Se um dia entrar algo assim, a frase de privacidade do rodapé muda no mesmo PR.
- **Texto novo** entra nos 8 arquivos de `idiomas/`, na mesma chave. Botão em uma linha só, nos 8 idiomas, em 320 pontos.
- **Ninguém joga sem baixar:** nada de jogo no navegador, nem prova, nem quadro, nem link para jogar (o `verificar_site.mjs` confere).
- **Um botão principal:** "Baixar". No Android baixa o APK direto; nos outros aparelhos leva à seção de baixar, que diz que é só para Android. Nunca mandar desligar proteção do celular.
- **O mundo não acaba na cidade:** nenhuma cena mostra só um quadrado solto. O que há em volta é o mapa do próprio jogo, e nada do que ele não tem.
- **Caminho sempre relativo**; só a 404, o mapa do site e as metas usam o endereço inteiro, tirado do `config.js`.
- **Movimento:** tudo para fora da tela, pelo botão de pausa e com "reduzir movimento".

## Organização do repositório

- Scripts, cada um na pasta do que faz: `scripts/montar/`, `conferir/`, `testes/`, `fotos/` e `dados/`. Todo `.mjs` de `scripts/testes/` é um teste; o que eles têm em comum vai em
  `scripts/testes/apoio/`. O nome do teste é `{página ou parte}_{o que confere}`, sem sigla nem código. As ferramentas do 3D moram com ele, em `cenas/ferramentas/`.
- O mapa é o `README.md`: arquivo ou pasta nova entra nele no mesmo PR.
- Arquivo montado nunca se edita à mão (`_site/`, `assets/cenas.js`): mude a fonte e monte de novo.
- O endereço publicado nunca muda.
- O protótipo (`_pranchetas/`) sai do repositório no PR em que o código dele sai.
- Antes do push: `npm ci`, `node scripts/conferir/verificar_site.mjs` (roda também o `seo.mjs`) e, se mexeu na página, `node scripts/conferir/testes_tela.mjs`. Mudou de propósito o que o SEO
  guarda: `node scripts/conferir/seo.mjs --gravar` no mesmo PR, dito no resumo.
