# 🎭 Relatório de Validação e Testes — Teatro Aurora

## 1. Identificação

| Informação | Descrição |
|---|---|
| **Aplicação** | Teatro Aurora |
| **Documento** | Relatório de validação, testes e correções |
| **Criação** | 07/12/2026 |
| **Última atualização** | 13/12/2026 |
| **Versão do documento** | 1.7 |
| **Versão testada** | Commit `a833f75` (HTML, CSS e JavaScript) |
| **Referências** | [DRI](DRI.md) · [Planejamento JavaScript](planejamento-js.md) · [Wireframe v0](wireframe.png) |

## 2. Objetivo

Este relatório registra os testes realizados na aplicação, comparando o resultado obtido com o resultado esperado para cada requisito funcional da DRI.

A versão 1.0 foi feita com a aplicação existente em 07/12/2026 (commit `c43fd23`). Na versão 1.1, os testes foram executados novamente em 08/12/2026 com o commit `03f18c4`. Na versão 1.2, o T16 foi reexecutado após o commit `e41dc59`, e os demais testes já executados foram repetidos para verificar se a alteração não prejudicou outras partes. Na versão 1.3, o T16 foi reexecutado após o commit `1f00962`. As versões 1.0 a 1.3 testaram apenas HTML e CSS.

Na versão 1.4, após o commit `60a4fd4`, que adicionou o `script.js`, foram executados os testes de JavaScript (T06 a T14), o T15 foi reexecutado e os demais testes foram repetidos.

Na versão 1.5, após os commits `f53a971` (cor do assento selecionado) e `38526b2` (correção da seleção no JavaScript), os testes T06 a T14 foram reexecutados em 12/12/2026 e os demais testes foram repetidos.

Na versão 1.6, após os commits `07bef0c` (assentos inicialmente ocupados) e `fded7b9` (estilo dos assentos ocupados), todos os testes foram repetidos em 13/12/2026.

Na versão 1.7, após os commits `a83a186` (nova correção do mapa em telas menores), `6764d6d` (link do GitHub Pages no README) e `db2cfec` a `a833f75` (resumo financeiro da reserva), todos os testes foram repetidos no mesmo dia, e foi criado o teste T18, para o valor total da reserva.

## 3. Como os testes foram realizados

- A página foi aberta no navegador a partir da versão publicada no GitHub Pages (https://muristack.github.io/Teatro_Aurora/).
- Os assentos, setores e textos foram conferidos na tela.
- A quantidade e a identificação dos assentos foram conferidas pelo atributo `data-id` de cada botão, usando as ferramentas do desenvolvedor do navegador (F12).
- O console do navegador foi verificado para identificar erros de carregamento.
- Nos testes de JavaScript, depois de cada clique, foram conferidos a cor do assento, o contador, o resumo e quais assentos tinham a classe `selecionado` (pelo console, com `document.querySelectorAll('.selecionado')`). A página foi recarregada entre um teste e outro.
- A partir de 13/12/2026, o assento A3 passou a ser ocupado (commit `07bef0c`). Por isso, nos testes T06, T07, T09, T12, T13 e T14, o A3 foi substituído pelo A5, que continua disponível. No T08, foi usado o próprio A3.
- A partir do commit `db2cfec`, o painel passou a se chamar "Resumo da reserva" e mostra, em campos separados, os assentos selecionados, a quantidade, o valor unitário e o valor total. Os testes passaram a conferir esses campos.

**Situações utilizadas:**

- **Aprovado:** o resultado obtido corresponde ao esperado.
- **Reprovado:** o resultado obtido é diferente do esperado.
- **Não executado:** o teste ainda não foi realizado.

## 4. Registro dos testes

| ID | RF | Data | Procedimento | Esperado | Obtido | Situação | Responsável |
|---|---|---|---|---|---|---|---|
| **T01** | RF01 | 08/12/2026 | Abrir a página e contar os assentos e seus identificadores (`data-id`). | 108 assentos, cada um com identificação única. | 108 assentos e 108 identificadores diferentes. Nenhum assento sem identificação. | Aprovado | Francisco Wilson |
| **T02** | RF01 | 08/12/2026 | Comparar os identificadores com o padrão da DRI (seção 5.2). | A1 a E12, CE1-1 a CE4-3, CD1-1 a CD4-3, MA1 a MB12. | Todos os identificadores estão presentes. Nenhum está faltando ou fora do padrão. | Aprovado | Francisco Wilson |
| **T03** | RF04 | 08/12/2026 | Abrir a página e verificar os setores do teatro. | Palco, plateia, camarotes esquerdos, camarotes direitos e mezanino visíveis. | Todos os setores aparecem. Camarotes nas laterais; plateia e mezanino no centro; palco acima. | Aprovado | Francisco Wilson |
| **T04** | RF04 | 08/12/2026 | Contar os assentos de cada setor. | Plateia 60, camarotes esquerdos 12, camarotes direitos 12, mezanino 24. | Plateia 60, camarotes esquerdos 12, camarotes direitos 12, mezanino 24. | Aprovado | Francisco Wilson |
| **T05** | RF05 | 08/12/2026 | Abrir a página e verificar o contador antes de qualquer seleção. | O contador mostra 0 assentos selecionados. | "Quantidade selecionada: 0". Em 07/12 o texto era "Assentos selecionados: 0"; foi alterado no commit `038978e`. | Aprovado | Francisco Wilson |
| **T06** | RF02 | 09/12/2026 | Clicar no assento disponível A3. | A3 passa ao estado selecionado. | O contador mostra 1 e o resumo mostra "Assento selecionado: A3", mas o A3 continua verde (cor de disponível). A classe `selecionado` foi aplicada ao assento CD4-3, e não ao A3. | Reprovado | Francisco Wilson |
| **T07** | RF02 | 09/12/2026 | Clicar novamente no assento A3 já selecionado. | A3 volta ao estado disponível. | O A3 sai do resumo e o contador volta a 0. Porém, a classe `selecionado` é retirada do CD4-3, e não do A3. Como o A3 não mudou de cor no T06, não há volta visível ao estado disponível. | Reprovado | Francisco Wilson |
| **T08** | RF03 | 09/12/2026 | Clicar em um assento ocupado. | O assento permanece ocupado e aparece a mensagem "O assento X está ocupado.". | Não há nenhum assento ocupado na página: os 108 assentos estão como disponíveis. O `script.js` não verifica assentos ocupados e não usa a área de mensagens (`#mensagens`). | Reprovado | Francisco Wilson |
| **T09** | RF05 | 09/12/2026 | Selecionar A3, B5 e MA1. | O contador mostra 3 assentos selecionados. | "Quantidade selecionada: 3". O resumo mostra A3, B5 e MA1. | Aprovado | Francisco Wilson |
| **T10** | RF06 | 09/12/2026 | Selecionar três assentos e clicar em "Limpar seleção". | Todos voltam a disponível; contador 0; resumo vazio. | O contador volta a 0, o resumo mostra "Nenhum assento selecionado." e nenhum assento fica com a classe `selecionado`. Observação: a volta dos assentos à cor de disponível só poderá ser confirmada após a correção do T06, porque os assentos não chegam a mudar de cor. | Aprovado | Francisco Wilson |
| **T11** | RF06 | 09/12/2026 | **Limite:** clicar em "Limpar seleção" sem nenhum assento selecionado. | Nada muda e aparece a mensagem "Nenhum assento selecionado.". | Nada muda: o contador continua 0 e nenhum assento é alterado. Porém, nenhuma mensagem aparece em resposta ao clique: o texto "Nenhum assento selecionado." do resumo já estava visível antes do clique (é a mensagem de lista vazia do RF07), e a área `#mensagens` continua vazia. | Reprovado | Francisco Wilson |
| **T12** | RF07 | 09/12/2026 | Selecionar A3 e CE1-2 e verificar o resumo. | O resumo mostra os dois assentos com setor e identificação. | O resumo mostra "Assento selecionado: A3" e "Assento selecionado: CE1-2", sem o setor (plateia e camarote). | Reprovado | Francisco Wilson |
| **T13** | RF02, RF05 | 09/12/2026 | **Limite:** clicar 10 vezes seguidas no mesmo assento disponível. | O assento termina disponível (número par de cliques) e o contador mostra 0. | Após 10 cliques no A3, o contador mostra 0, o resumo mostra "Nenhum assento selecionado." e nenhum assento fica com a classe `selecionado`. Observação: os 10 cliques alternaram a classe no CD4-3, e não no A3 (mesma causa do T06); a cor do A3 só poderá ser confirmada após a correção. | Aprovado | Francisco Wilson |
| **T14** | RF02, RF05, RF06, RF07 | 09/12/2026 | **Sequência:** selecionar 3 assentos, desmarcar 1, limpar a seleção e selecionar 1 novo assento. | Contador mostra 1 e o resumo mostra somente o último assento. | Foram usados A3, B5 e C7, com desmarcação do B5 e seleção final do D1. Ao final, o contador mostra 1 e o resumo mostra somente "Assento selecionado: D1". Observação: ao desmarcar o B5, nenhum assento ficou com a classe `selecionado`, embora A3 e C7 continuassem no resumo (mesma causa do T06). | Aprovado | Francisco Wilson |
| **T15** | Geral | 08/12/2026 | Abrir a página com o console do navegador aberto (F12). | Página carrega sem erros no console. | Erro no console: o arquivo `script.js`, referenciado no `index.html`, não foi encontrado (`net::ERR_FILE_NOT_FOUND` ao abrir o arquivo localmente; 404 em servidor). | Reprovado | Francisco Wilson |
| **T16** | RF04 | 07/12/2026 | **Limite:** abrir a página em uma janela mais estreita (cerca de 1200 px de largura, por exemplo com o DevTools aberto ao lado). | Todos os setores continuam visíveis, sem rolagem horizontal. | Os camarotes direitos ficam cortados e aparece uma barra de rolagem horizontal. | Reprovado | Francisco Wilson |
| **T17** | RF02, RF03 | 08/12/2026 | Abrir a página e verificar a legenda dos estados dos assentos (DRI, seção 5.3). | Legenda com os estados Disponível, Selecionado e Ocupado. | A legenda aparece no painel "Resumo da seleção" com os três estados. | Aprovado | Francisco Wilson |
| **T18** | Resumo financeiro | 13/12/2026 | Selecionar A5; depois B5 e C7; depois desmarcar B5. Conferir a quantidade e o valor total a cada passo. | Valor total igual à quantidade multiplicada pelo valor unitário (R$ 15,00). | 1 assento: R$ 15,00. 3 assentos: R$ 45,00. Após desmarcar o B5, 2 assentos: R$ 30,00. Sem seleção: R$ 0,00. | Aprovado | Francisco Wilson |

Os testes T06 a T14 foram executados em 09/12/2026, após o commit `60a4fd4`. Os resultados de T15 e T16 após as correções, a reexecução de T06 a T14 em 12/12/2026 e a repetição de todos os testes em 13/12/2026 estão na seção 6. O T18 foi criado na versão 1.7, porque o resumo financeiro não estava previsto na DRI.

## 5. Problemas e correções

| Teste | Problema | Causa | Correção | Commit |
|---|---|---|---|---|
| **T15** | Erro ao carregar `script.js`. | O `index.html` já referencia o `script.js`, mas o arquivo ainda não foi criado. | Criado o `script.js` na implementação do JavaScript. | `60a4fd4` |
| **T15** (reexecução) | Erro 404 ao carregar `favicon.ico`. | O navegador procura um ícone para a aba, e a página não define nenhum. | Adicionado `<link rel="icon" href="data:,">` no `<head>` do `index.html`. | `81c30dd` |
| **T16** | Camarotes direitos cortados em janelas mais estreitas. | O mapa (camarotes esquerdos, plateia e camarotes direitos) não se ajusta quando a largura da janela diminui. | Removido o `padding-left: 310px` do `.layout-teatro` e adicionados `flex-wrap: wrap` e `justify-content: center`. | `e41dc59` |
| **T16** (reexecução) | Além dos camarotes direitos, o painel "Resumo da seleção" também fica cortado ou fora da tela em janelas de 1200 px e 1366 px. | A largura do mapa somada à do painel lateral é maior que a largura da janela. | Mesma correção: com `flex-wrap: wrap`, o painel passa para baixo do mapa quando não há espaço ao lado. | `e41dc59` |
| **T16** (2ª reexecução) | Em uma janela de 982 px, o mapa é cortado dos dois lados; os camarotes esquerdos ficam fora da tela, sem rolagem. | O mapa tem largura fixa de 1060 px (`.setores-centrais` com `min-width: 620px` e camarotes com 200 px). Como o `.layout-teatro` usa `justify-content: center`, a parte que sobra vai para os dois lados, e a da esquerda não pode ser alcançada pela rolagem. | Trocado `justify-content: center` por `safe center` no `.layout-teatro` e adicionado `@media (max-width: 1100px)`, que reduz os camarotes para 160 px, libera a largura de `.setores-centrais` e diminui os assentos para 32 px. | `1f00962` |
| **T06**, **T07** | O assento clicado não muda de cor. A classe `selecionado` é colocada e retirada sempre no CD4-3, o último assento da página. | 1) No `script.js`, o evento de clique usa `assento.classList`, mas `assento` é a variável do laço `for` (declarada com `var`) e, depois do laço, vale o último assento (CD4-3). O correto é `this.classList`. 2) O `style.css` só define a cor das marcações da legenda (`.legenda-selecionado`); não há regra para `.assento.selecionado`, então nenhum assento muda de cor. | Criada a regra `.assento.selecionado` no `style.css`, com a mesma cor da legenda (`#a77b3b`). No `script.js`, o evento de clique passou a usar `this.classList`, e a lista de selecionados passou a guardar o próprio botão do assento. | `f53a971`, `38526b2` |
| **T08** | Não é possível testar o bloqueio de assentos ocupados. | Nenhum assento foi definido como ocupado, e o `script.js` não verifica a classe `ocupado` nem exibe mensagens em `#mensagens`. | Definidos 10 assentos inicialmente ocupados (CE2-2, A3, A4, B8, C6, D7, E10, MA5, MB9 e CD3-1) e criada a regra `.ocupado` no `style.css`, com a cor da legenda. Pendente: o `script.js` só adiciona o evento de clique aos assentos `.disponivel`; falta verificar a classe `ocupado` no clique e exibir a mensagem em `#mensagens` (RF03). | `07bef0c`, `fded7b9`; JavaScript pendente |
| **T11** | Ao clicar em "Limpar seleção" sem assentos selecionados, nenhuma mensagem aparece em resposta. | O clique em "Limpar seleção" não verifica se há assentos selecionados e não usa a área `#mensagens`; a função `mostrarMensagem()` prevista no planejamento JavaScript não foi criada. | Pendente: verificar se a lista está vazia antes de limpar e, nesse caso, exibir "Nenhum assento selecionado." em `#mensagens` (RF06). | Pendente |
| **T12** | O resumo não mostra o setor dos assentos. | A função `atualizarResumo()` mostra apenas o identificador (`data-id`). | Pendente: mostrar o setor junto com o identificador (por exemplo, "Plateia – A3" e "Camarote – CE1-2"), como previsto no planejamento JavaScript (RF07). | Pendente |
| **T16** (3ª reexecução) | Em uma janela de 982 px, o mapa volta a ficar mais largo que a página: os camarotes direitos ficam cortados e aparece a rolagem horizontal. | O commit `fded7b9`, que adicionou o estilo dos assentos ocupados, também removeu o bloco `@media (max-width: 1100px)` do `style.css`, criado no commit `1f00962` para corrigir o T16. | Criado um novo bloco `@media (max-width: 1100px)`, que reduz os camarotes para 160 px, a área central para 580 px e os assentos para 30 px. | `a83a186` |
| **T11** (nova situação) | O botão "Limpar seleção" passou a ficar desativado quando não há assentos selecionados, então não é possível clicar nele e nenhuma mensagem aparece. | O `index.html` cria o botão com `disabled`, e o `script.js` o mantém desativado enquanto a quantidade é 0. A DRI e o planejamento JavaScript preveem uma mensagem nesse caso. | Pendente: exibir a mensagem em `#mensagens` ou atualizar a DRI e o planejamento para o botão desativado (decisão da equipe; issue #3). | Pendente |
| **T17** | A legenda dos estados (Disponível, Selecionado e Ocupado) não aparece mais na página. | O commit `db2cfec`, que criou o resumo financeiro, removeu do `index.html` o bloco da legenda e o bloco "Como selecionar". | Pendente: colocar a legenda de volta no painel lateral (DRI, seção 5.3). | Pendente |

## 6. Reexecução dos testes

| Teste | Data | Resultado após correção | Situação |
|---|---|---|---|
| **T15** | 08/12/2026 | O erro continua: o `script.js` ainda não existe no repositório. | Reprovado |
| **T16** | 08/12/2026 | Com o DevTools aberto ao lado (janela com cerca de 1200 px), os camarotes direitos continuam cortados e o painel "Resumo da seleção" fica fora da tela, sendo necessário usar a rolagem horizontal. Em 1366 px (tamanho comum de notebook), o painel também fica cortado. | Reprovado |
| **T16** | 08/12/2026 | Após o commit `e41dc59`: o painel "Resumo da seleção" passou a ficar abaixo do mapa quando não há espaço ao lado. Porém, com o DevTools aberto (página com 982 px de largura), o mapa continua mais largo que a janela (1014 px): os camarotes direitos ficam cortados e os camarotes esquerdos ficam 47 px para fora da tela, à esquerda, sem possibilidade de rolagem até eles. | Reprovado |
| T01 a T05 e T17 | 08/12/2026 | Repetidos após o commit `e41dc59`: 108 assentos com identificação única, setores e quantidades corretos, contador em 0 e legenda visível. A alteração não prejudicou essas partes. | Aprovado |
| **T16** | 08/12/2026 | Após o commit `1f00962`: com o DevTools aberto, na versão publicada no GitHub Pages, a janela e a página têm 966 px de largura, ou seja, a página cabe inteira; os camarotes esquerdos começam a 31 px da borda esquerda. Os camarotes esquerdos e direitos aparecem completos, cada fileira e cada camarote continuam em uma única linha e não há rolagem horizontal. Em 1366 px e 1920 px o layout continua igual ao anterior. | Aprovado |
| T01 a T05 e T17 | 08/12/2026 | Repetidos após o commit `1f00962`: 108 assentos com identificação única, setores e quantidades corretos, contador em 0 e legenda visível. | Aprovado |
| **T15** | 08/12/2026 | Após o commit `1f00962`, na versão publicada no GitHub Pages: o console mostra dois erros 404, um do `script.js` (ainda não criado) e outro do `favicon.ico`. | Reprovado |
| **T15** | 09/12/2026 | Após os commits `81c30dd` e `60a4fd4`: a página carrega sem erros no console; `style.css` e `script.js` são carregados com sucesso (status 200). | Aprovado |
| T01 a T05, T16 e T17 | 09/12/2026 | Repetidos após o commit `60a4fd4`: 108 assentos com identificação única, setores e quantidades corretos, contador em 0 e legenda visível. Em uma janela de 982 px, a página tem 967 px de largura, sem rolagem horizontal, e os camarotes esquerdos começam a 31 px da borda. O JavaScript não prejudicou essas partes. | Aprovado |
| **T06** | 12/12/2026 | Após os commits `f53a971` e `38526b2`: ao clicar no A3, o próprio A3 muda da cor de disponível (verde) para a cor de selecionado (dourado, a mesma da legenda). O contador mostra 1, o resumo mostra "Assento selecionado: A3" e somente o A3 tem a classe `selecionado`. | Aprovado |
| **T07** | 12/12/2026 | Ao clicar novamente no A3, ele volta à cor de disponível, perde a classe `selecionado`, o contador volta a 0 e o resumo mostra "Nenhum assento selecionado.". | Aprovado |
| **T08** | 12/12/2026 | Continua sem assentos ocupados: os 108 assentos estão como disponíveis. O `script.js` não verifica a classe `ocupado` e a área `#mensagens` continua vazia. | Reprovado |
| **T09** | 12/12/2026 | "Quantidade selecionada: 3". O resumo mostra A3, B5 e MA1, e os três assentos ficam com a cor de selecionado. | Aprovado |
| **T10** | 12/12/2026 | O contador volta a 0, o resumo mostra "Nenhum assento selecionado." e os três assentos voltam à cor de disponível. A observação da versão 1.4 sobre a cor foi confirmada. | Aprovado |
| **T11** | 12/12/2026 | Nada muda, mas continua sem mensagem em resposta ao clique: a área `#mensagens` permanece vazia. | Reprovado |
| **T12** | 12/12/2026 | O resumo mostra "Assento selecionado: A3" e "Assento selecionado: CE1-2", ainda sem o setor. | Reprovado |
| **T13** | 12/12/2026 | Após 10 cliques no A3, o contador mostra 0, o resumo mostra "Nenhum assento selecionado." e o A3 termina com a cor de disponível. | Aprovado |
| **T14** | 12/12/2026 | Com A3, B5 e C7 selecionados, ao desmarcar o B5 somente ele volta à cor de disponível; A3 e C7 continuam selecionados e no resumo. Ao final, o contador mostra 1 e o resumo mostra somente "Assento selecionado: D1". | Aprovado |
| T01 a T05, T15, T16 e T17 | 12/12/2026 | Repetidos após o commit `38526b2`: 108 assentos com identificação única, setores e quantidades corretos, contador em 0 e legenda visível. O console não mostra erros e `style.css` e `script.js` são carregados com sucesso (status 200). Em uma janela de 982 px, a página tem 967 px de largura, sem rolagem horizontal, e os camarotes esquerdos começam a 31 px da borda. | Aprovado |
| **T08** | 13/12/2026 | Após os commits `07bef0c` e `fded7b9`: 10 assentos aparecem como ocupados, na cor cinza da legenda. Ao clicar no A3 (ocupado), ele continua ocupado e não entra no contador nem no resumo. Porém, nenhuma mensagem aparece: a área `#mensagens` continua vazia. | Reprovado |
| **T06** e **T07** | 13/12/2026 | Com o A5 no lugar do A3: ao clicar, o A5 muda para a cor de selecionado, o contador mostra 1 e o resumo mostra "Assento selecionado: A5". Ao clicar de novo, volta à cor de disponível e o contador volta a 0. | Aprovado |
| **T09** e **T10** | 13/12/2026 | Com A5, B5 e MA1: "Quantidade selecionada: 3" e os três com a cor de selecionado. Após "Limpar seleção", os três voltam à cor de disponível, o contador mostra 0 e o resumo mostra "Nenhum assento selecionado.". | Aprovado |
| **T11** | 13/12/2026 | Nada muda, mas continua sem mensagem em resposta ao clique: a área `#mensagens` permanece vazia. | Reprovado |
| **T12** | 13/12/2026 | Com A5 e CE1-2: o resumo mostra "Assento selecionado: A5" e "Assento selecionado: CE1-2", ainda sem o setor. | Reprovado |
| **T13** e **T14** | 13/12/2026 | Com o A5 no lugar do A3: após 10 cliques, o contador mostra 0 e o A5 termina com a cor de disponível. Na sequência com A5, B5 e C7, ao desmarcar o B5 somente ele volta à cor de disponível; ao final, o contador mostra 1 e o resumo mostra somente "Assento selecionado: D1". | Aprovado |
| **T16** | 13/12/2026 | Após o commit `fded7b9`: em uma janela de 982 px (página com 967 px), o mapa ocupa 1080 px. Os camarotes direitos ficam cortados e aparece a rolagem horizontal. Em 1366 px, a página continua sem rolagem horizontal. | Reprovado |
| T01 a T05, T15 e T17 | 13/12/2026 | Repetidos após o commit `ff9ffe1`: 108 assentos com identificação única, setores e quantidades corretos, contador em 0 e legenda com os três estados. O console não mostra erros e `style.css?v=4` e `script.js?v=4` são carregados com sucesso (status 200). | Aprovado |
| **T16** | 13/12/2026 | Após o commit `a83a186`: em uma janela de 982 px, a página tem 967 px de largura, sem rolagem horizontal; os camarotes esquerdos começam a 22 px da borda e os direitos terminam a 946 px. Em 1366 px, também não há rolagem horizontal. | Aprovado |
| **T17** | 13/12/2026 | Após o commit `db2cfec`: a legenda não aparece mais na página. O painel "Resumo da reserva" mostra apenas os assentos selecionados, a quantidade, o valor unitário, o valor total e o botão "Limpar seleção". | Reprovado |
| **T08** | 13/12/2026 | Ao clicar no A3 (ocupado), ele continua ocupado e não entra na seleção, mas nenhuma mensagem aparece em `#mensagens`. | Reprovado |
| **T11** | 13/12/2026 | Sem assentos selecionados, o botão "Limpar seleção" fica desativado: não é possível clicar e nenhuma mensagem aparece. | Reprovado |
| **T12** | 13/12/2026 | Com A5 e CE1-2: o campo "Assentos selecionados" mostra "A5, CE1-2", ainda sem o setor. | Reprovado |
| T06, T07, T09, T10, T13 e T14 | 13/12/2026 | Após os commits do resumo financeiro: a seleção e a desmarcação mudam a cor do assento; o campo "Assentos selecionados" mostra os assentos separados por vírgula (ou "Nenhum"); a quantidade e o valor total acompanham cada alteração; "Limpar seleção" devolve todos os assentos à cor de disponível. Na sequência do T14, o resultado final é "D1", quantidade 1 e R$ 15,00. | Aprovado |
| T01 a T05 e T15 | 13/12/2026 | 108 assentos com identificação única, setores e quantidades corretos e quantidade inicial 0. O console não mostra erros; `style.css?v=5` e `script.js?v=4` são carregados com sucesso (status 200). Observação: o `script.js` foi alterado, mas o `index.html` continua usando `?v=4`, o que pode fazer o navegador usar uma versão antiga guardada. | Aprovado |

## 7. Conclusão da equipe

> Conclusão parcial, referente à versão testada em 13/12/2026. Será atualizada até a entrega final.

**Principais dificuldades encontradas:**
Ainda em levantamento. Até a versão 1.3, a principal limitação foi testar a aplicação antes da implementação do JavaScript, o que permitiu validar apenas a estrutura e a organização visual. Na versão 1.4, a principal dificuldade foi perceber que o contador e o resumo funcionavam, mas o assento clicado não mudava de cor. Foi necessário conferir pelo console qual assento recebia a classe `selecionado` para encontrar a causa.

**Problemas identificados e corrigidos:**
Foram identificados o erro de carregamento do `script.js` (T15) e o corte de partes da página em janelas mais estreitas (T16). O commit `e41dc59` resolveu o corte do painel "Resumo da seleção", e o commit `1f00962` resolveu o corte do mapa em 982 px. O T15 foi aprovado após a criação do `script.js` (commit `60a4fd4`) e a correção do erro do `favicon.ico` (commit `81c30dd`).

Nos testes de JavaScript da versão 1.4, foram identificados quatro problemas: o assento clicado não mudava de cor (T06 e T07), não há assentos ocupados nem bloqueio de seleção (T08), não aparece mensagem ao limpar uma seleção vazia (T11) e o resumo não mostra o setor (T12). O problema do T06 e do T07 foi corrigido pelos commits `f53a971` e `38526b2`. Os outros três continuam pendentes. Para o T08, os assentos ocupados já foram definidos e estilizados (commits `07bef0c` e `fded7b9`); falta a parte do JavaScript.

Na versão 1.6, o T16 voltou a ser reprovado: o commit `fded7b9` removeu o bloco `@media (max-width: 1100px)`, que corrigia o corte do mapa em janelas menores. Isso mostrou a importância de repetir todos os testes depois de cada alteração, e não apenas o teste relacionado a ela.

Na versão 1.7, o T16 voltou a ser aprovado (commit `a83a186`). Por outro lado, o resumo financeiro removeu a legenda (T17 reprovado) e passou a desativar o botão "Limpar seleção" sem seleção (T11). O resumo financeiro não estava previsto na DRI nem no planejamento JavaScript; por isso foi criado o T18, e esses documentos precisam ser atualizados. As pendências do JavaScript foram registradas na issue #3 do repositório.

**Funcionalidades com limitações ou não implementadas:**
- Seleção e desmarcação de assentos (RF02): funciona; o assento clicado muda de cor e volta ao estado disponível (T06, T07, T13 e T14).
- Bloqueio de assentos ocupados (RF03): os assentos ocupados não podem ser selecionados, mas nenhuma mensagem avisa o usuário (T08).
- Visualização dos setores (RF04): funciona também em janelas de cerca de 980 px (T16).
- Legenda dos estados (RF02 e RF03): removida da página (T17).
- Resumo financeiro (fora da DRI): o valor total é calculado corretamente (T18).
- Atualização do contador (RF05): funciona (T09, T13 e T14).
- Limpeza da seleção (RF06): limpa o contador e o resumo (T10), mas não exibe mensagem quando não há assentos selecionados (T11).
- Resumo com os assentos escolhidos (RF07): mostra os assentos, mas sem o setor (T12).

**O que a equipe aprendeu:**
A ser preenchido ao final do desenvolvimento.

## 8. Histórico de alterações

| Data | Versão | Alteração | Motivo |
|---|---|---|---|
| 07/12/2026 | 1.0 | Criação do relatório, com os testes de RF01, RF04 e RF05 executados, dois problemas registrados (T15 e T16) e os demais testes planejados. | Iniciar a validação da aplicação com a versão disponível. |
| 08/12/2026 | 1.1 | Reexecução dos testes no commit `03f18c4`, atualização do T05, novo teste T17 (legenda) e registro da reexecução de T15 e T16. | Acompanhar as alterações de HTML e CSS feitas em 07/12/2026. |
| 08/12/2026 | 1.2 | Registro da correção do T16 (commit `e41dc59`), nova reexecução do T16 (ainda reprovado em 982 px) e repetição dos testes T01 a T05 e T17. | Verificar a correção do T16 e se outras partes não foram prejudicadas. |
| 08/12/2026 | 1.3 | Registro da segunda correção do T16 (commit `1f00962`) e reexecução do T16, agora aprovado. | Confirmar a correção do T16 em telas menores. |
| 09/12/2026 | 1.4 | Execução dos testes T06 a T14 no commit `60a4fd4`, reexecução do T15 (aprovado), repetição de T01 a T05, T16 e T17 e registro de quatro problemas pendentes (T06/T07, T08, T11 e T12). O esperado do T09 passou a não depender do texto do contador, alterado no commit `038978e`. | Validar a primeira versão do JavaScript. |
| 12/12/2026 | 1.5 | Reexecução dos testes T06 a T14 após os commits `f53a971` e `38526b2`: T06 e T07 aprovados; T08, T11 e T12 continuam reprovados. Repetição de T01 a T05, T15, T16 e T17. | Verificar a correção da seleção de assentos. |
| 13/12/2026 | 1.6 | Repetição de todos os testes após os commits `07bef0c`, `fded7b9` e `ff9ffe1`. T08 continua reprovado (há assentos ocupados, mas sem mensagem); T16 voltou a ser reprovado. O A3, agora ocupado, foi substituído pelo A5 nos testes de seleção. | Verificar os assentos ocupados e se as alterações não prejudicaram outras partes. |
| 13/12/2026 | 1.7 | Repetição de todos os testes no commit `a833f75`. T16 aprovado novamente; T17 reprovado (legenda removida); nova situação do T11 (botão desativado); criação do T18 (valor total), aprovado. | Verificar a correção do T16 e o novo resumo financeiro. |
