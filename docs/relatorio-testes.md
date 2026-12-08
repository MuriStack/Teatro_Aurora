# 🎭 Relatório de Validação e Testes — Teatro Aurora

## 1. Identificação

| Informação | Descrição |
|---|---|
| **Aplicação** | Teatro Aurora |
| **Documento** | Relatório de validação, testes e correções |
| **Criação** | 07/12/2026 |
| **Última atualização** | 08/12/2026 |
| **Versão do documento** | 1.3 |
| **Versão testada** | Commit `1f00962` (HTML e CSS, sem JavaScript) |
| **Referências** | [DRI](DRI.md) · [Planejamento JavaScript](planejamento-js.md) · [Wireframe v0](wireframe.png) |

## 2. Objetivo

Este relatório registra os testes realizados na aplicação, comparando o resultado obtido com o resultado esperado para cada requisito funcional da DRI.

A versão 1.0 foi feita com a aplicação existente em 07/12/2026 (commit `c43fd23`). Na versão 1.1, os testes foram executados novamente em 08/12/2026 com o commit `03f18c4`. Na versão 1.2, o T16 foi reexecutado após o commit `e41dc59`, e os demais testes já executados foram repetidos para verificar se a alteração não prejudicou outras partes. Na versão 1.3, o T16 foi reexecutado após o commit `1f00962`. As duas versões possuem apenas HTML e CSS. Os testes que dependem do JavaScript estão registrados como **Não executado** e serão realizados após a implementação do `script.js`.

## 3. Como os testes foram realizados

- A página `index.html` foi aberta no navegador a partir da versão publicada no repositório.
- Os assentos, setores e textos foram conferidos na tela.
- A quantidade e a identificação dos assentos foram conferidas pelo atributo `data-id` de cada botão, usando as ferramentas do desenvolvedor do navegador (F12).
- O console do navegador foi verificado para identificar erros de carregamento.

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
| **T06** | RF02 | — | Clicar no assento disponível A3. | A3 passa ao estado selecionado. | — | Não executado | Francisco Wilson |
| **T07** | RF02 | — | Clicar novamente no assento A3 já selecionado. | A3 volta ao estado disponível. | — | Não executado | Francisco Wilson |
| **T08** | RF03 | — | Clicar em um assento ocupado. | O assento permanece ocupado e aparece a mensagem "O assento X está ocupado.". | — | Não executado | Francisco Wilson |
| **T09** | RF05 | — | Selecionar A3, B5 e MA1. | Contador mostra "Assentos selecionados: 3". | — | Não executado | Francisco Wilson |
| **T10** | RF06 | — | Selecionar três assentos e clicar em "Limpar seleção". | Todos voltam a disponível; contador 0; resumo vazio. | — | Não executado | Francisco Wilson |
| **T11** | RF06 | — | **Limite:** clicar em "Limpar seleção" sem nenhum assento selecionado. | Nada muda e aparece a mensagem "Nenhum assento selecionado.". | — | Não executado | Francisco Wilson |
| **T12** | RF07 | — | Selecionar A3 e CE1-2 e verificar o resumo. | O resumo mostra os dois assentos com setor e identificação. | — | Não executado | Francisco Wilson |
| **T13** | RF02, RF05 | — | **Limite:** clicar 10 vezes seguidas no mesmo assento disponível. | O assento termina disponível (número par de cliques) e o contador mostra 0. | — | Não executado | Francisco Wilson |
| **T14** | RF02, RF05, RF06, RF07 | — | **Sequência:** selecionar 3 assentos, desmarcar 1, limpar a seleção e selecionar 1 novo assento. | Contador mostra 1 e o resumo mostra somente o último assento. | — | Não executado | Francisco Wilson |
| **T15** | Geral | 08/12/2026 | Abrir a página com o console do navegador aberto (F12). | Página carrega sem erros no console. | Erro no console: o arquivo `script.js`, referenciado no `index.html`, não foi encontrado (`net::ERR_FILE_NOT_FOUND` ao abrir o arquivo localmente; 404 em servidor). | Reprovado | Francisco Wilson |
| **T16** | RF04 | 07/12/2026 | **Limite:** abrir a página em uma janela mais estreita (cerca de 1200 px de largura, por exemplo com o DevTools aberto ao lado). | Todos os setores continuam visíveis, sem rolagem horizontal. | Os camarotes direitos ficam cortados e aparece uma barra de rolagem horizontal. | Reprovado | Francisco Wilson |
| **T17** | RF02, RF03 | 08/12/2026 | Abrir a página e verificar a legenda dos estados dos assentos (DRI, seção 5.3). | Legenda com os estados Disponível, Selecionado e Ocupado. | A legenda aparece no painel "Resumo da seleção" com os três estados. | Aprovado | Francisco Wilson |

Os testes T06 a T14 dependem do arquivo `script.js`, que ainda não existe no repositório. O teste T08 também depende da definição dos assentos inicialmente ocupados: na versão testada, todos os 108 assentos estão como disponíveis.

## 5. Problemas e correções

| Teste | Problema | Causa | Correção | Commit |
|---|---|---|---|---|
| **T15** | Erro ao carregar `script.js`. | O `index.html` já referencia o `script.js`, mas o arquivo ainda não foi criado. | Pendente: criação do `script.js` na implementação do JavaScript. | Pendente |
| **T16** | Camarotes direitos cortados em janelas mais estreitas. | O mapa (camarotes esquerdos, plateia e camarotes direitos) não se ajusta quando a largura da janela diminui. | Removido o `padding-left: 310px` do `.layout-teatro` e adicionados `flex-wrap: wrap` e `justify-content: center`. | `e41dc59` |
| **T16** (reexecução) | Além dos camarotes direitos, o painel "Resumo da seleção" também fica cortado ou fora da tela em janelas de 1200 px e 1366 px. | A largura do mapa somada à do painel lateral é maior que a largura da janela. | Mesma correção: com `flex-wrap: wrap`, o painel passa para baixo do mapa quando não há espaço ao lado. | `e41dc59` |
| **T16** (2ª reexecução) | Em uma janela de 982 px, o mapa é cortado dos dois lados; os camarotes esquerdos ficam fora da tela, sem rolagem. | O mapa tem largura fixa de 1060 px (`.setores-centrais` com `min-width: 620px` e camarotes com 200 px). Como o `.layout-teatro` usa `justify-content: center`, a parte que sobra vai para os dois lados, e a da esquerda não pode ser alcançada pela rolagem. | Trocado `justify-content: center` por `safe center` no `.layout-teatro` e adicionado `@media (max-width: 1100px)`, que reduz os camarotes para 160 px, libera a largura de `.setores-centrais` e diminui os assentos para 32 px. | `1f00962` |

## 6. Reexecução dos testes

| Teste | Data | Resultado após correção | Situação |
|---|---|---|---|
| **T15** | 08/12/2026 | O erro continua: o `script.js` ainda não existe no repositório. | Reprovado |
| **T16** | 08/12/2026 | Com o DevTools aberto ao lado (janela com cerca de 1200 px), os camarotes direitos continuam cortados e o painel "Resumo da seleção" fica fora da tela, sendo necessário usar a rolagem horizontal. Em 1366 px (tamanho comum de notebook), o painel também fica cortado. | Reprovado |
| **T16** | 08/12/2026 | Após o commit `e41dc59`: o painel "Resumo da seleção" passou a ficar abaixo do mapa quando não há espaço ao lado. Porém, com o DevTools aberto (página com 982 px de largura), o mapa continua mais largo que a janela (1014 px): os camarotes direitos ficam cortados e os camarotes esquerdos ficam 47 px para fora da tela, à esquerda, sem possibilidade de rolagem até eles. | Reprovado |
| T01 a T05 e T17 | 08/12/2026 | Repetidos após o commit `e41dc59`: 108 assentos com identificação única, setores e quantidades corretos, contador em 0 e legenda visível. A alteração não prejudicou essas partes. | Aprovado |
| **T16** | 08/12/2026 | Após o commit `1f00962`: com o DevTools aberto, na versão publicada no GitHub Pages, a janela e a página têm 966 px de largura, ou seja, a página cabe inteira; os camarotes esquerdos começam a 31 px da borda esquerda. Os camarotes esquerdos e direitos aparecem completos, cada fileira e cada camarote continuam em uma única linha e não há rolagem horizontal. Em 1366 px e 1920 px o layout continua igual ao anterior. | Aprovado |
| T01 a T05 e T17 | 08/12/2026 | Repetidos após o commit `1f00962`: 108 assentos com identificação única, setores e quantidades corretos, contador em 0 e legenda visível. | Aprovado |

## 7. Conclusão da equipe

> Conclusão parcial, referente à versão testada em 07/12/2026. Será atualizada até a entrega final.

**Principais dificuldades encontradas:**
Ainda em levantamento. Nesta etapa, a principal limitação foi testar a aplicação antes da implementação do JavaScript, o que permitiu validar apenas a estrutura e a organização visual.

**Problemas identificados e corrigidos:**
Foram identificados o erro de carregamento do `script.js` (T15), que deverá ser resolvido com a criação do arquivo, e o corte de partes da página em janelas mais estreitas (T16). Na primeira reexecução, em 08/12/2026, o problema continuou. O commit `e41dc59` resolveu o corte do painel "Resumo da seleção", mas o T16 continuou reprovado: em uma janela de 982 px, o mapa (1060 px de largura fixa) é cortado dos dois lados. Após a segunda correção (commit `1f00962`), o T16 foi aprovado: em 982 px, 1366 px e 1920 px a página aparece inteira, sem corte e sem rolagem horizontal.

**Funcionalidades com limitações ou não implementadas:**
- Seleção e desmarcação de assentos (RF02).
- Bloqueio de assentos ocupados (RF03). Ainda não há assentos marcados como ocupados.
- Atualização automática do contador (RF05). Apenas o valor inicial foi verificado.
- Limpeza da seleção (RF06). O botão existe, mas ainda não possui funcionamento.
- Resumo com os assentos escolhidos (RF07). A área existe, mas ainda não é preenchida.
- A legenda dos estados foi adicionada (T17). A área de mensagens (`#mensagens`) já existe, mas só será preenchida pelo JavaScript (RF03 e RF06).

**O que a equipe aprendeu:**
A ser preenchido ao final do desenvolvimento.

## 8. Histórico de alterações

| Data | Versão | Alteração | Motivo |
|---|---|---|---|
| 07/12/2026 | 1.0 | Criação do relatório, com os testes de RF01, RF04 e RF05 executados, dois problemas registrados (T15 e T16) e os demais testes planejados. | Iniciar a validação da aplicação com a versão disponível. |
| 08/12/2026 | 1.1 | Reexecução dos testes no commit `03f18c4`, atualização do T05, novo teste T17 (legenda) e registro da reexecução de T15 e T16. | Acompanhar as alterações de HTML e CSS feitas em 07/12/2026. |
| 08/12/2026 | 1.2 | Registro da correção do T16 (commit `e41dc59`), nova reexecução do T16 (ainda reprovado em 982 px) e repetição dos testes T01 a T05 e T17. | Verificar a correção do T16 e se outras partes não foram prejudicadas. |
| 08/12/2026 | 1.3 | Registro da segunda correção do T16 (commit `1f00962`) e reexecução do T16, agora aprovado. | Confirmar a correção do T16 em telas menores. |
