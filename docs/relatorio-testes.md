# 🎭 Relatório de Validação e Testes — Teatro Aurora

## 1. Identificação

| Informação | Descrição |
|---|---|
| **Aplicação** | Teatro Aurora |
| **Documento** | Relatório de validação, testes e correções |
| **Criação** | 07/12/2026 |
| **Última atualização** | 07/12/2026 |
| **Versão do documento** | 1.0 |
| **Versão testada** | Commit `c43fd23` (HTML e CSS, sem JavaScript) |
| **Referências** | [DRI](DRI.md) · [Planejamento JavaScript](planejamento-js.md) · [Wireframe v0](wireframe.png) |

## 2. Objetivo

Este relatório registra os testes realizados na aplicação, comparando o resultado obtido com o resultado esperado para cada requisito funcional da DRI.

Esta primeira versão foi feita com a aplicação existente em 07/12/2026, que possui apenas HTML e CSS. Os testes que dependem do JavaScript estão registrados como **Não executado** e serão realizados após a implementação do `script.js`.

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
| **T01** | RF01 | 07/12/2026 | Abrir a página e contar os assentos e seus identificadores (`data-id`). | 108 assentos, cada um com identificação única. | 108 assentos e 108 identificadores diferentes. Nenhum assento sem identificação. | Aprovado | Francisco Wilson |
| **T02** | RF01 | 07/12/2026 | Comparar os identificadores com o padrão da DRI (seção 5.2). | A1 a E12, CE1-1 a CE4-3, CD1-1 a CD4-3, MA1 a MB12. | Todos os identificadores estão presentes. Nenhum está faltando ou fora do padrão. | Aprovado | Francisco Wilson |
| **T03** | RF04 | 07/12/2026 | Abrir a página e verificar os setores do teatro. | Palco, plateia, camarotes esquerdos, camarotes direitos e mezanino visíveis. | Todos os setores aparecem. Camarotes nas laterais; plateia e mezanino no centro; palco acima. | Aprovado | Francisco Wilson |
| **T04** | RF04 | 07/12/2026 | Contar os assentos de cada setor. | Plateia 60, camarotes esquerdos 12, camarotes direitos 12, mezanino 24. | Plateia 60, camarotes esquerdos 12, camarotes direitos 12, mezanino 24. | Aprovado | Francisco Wilson |
| **T05** | RF05 | 07/12/2026 | Abrir a página e verificar o contador antes de qualquer seleção. | "Assentos selecionados: 0". | "Assentos selecionados: 0". | Aprovado | Francisco Wilson |
| **T06** | RF02 | — | Clicar no assento disponível A3. | A3 passa ao estado selecionado. | — | Não executado | Francisco Wilson |
| **T07** | RF02 | — | Clicar novamente no assento A3 já selecionado. | A3 volta ao estado disponível. | — | Não executado | Francisco Wilson |
| **T08** | RF03 | — | Clicar em um assento ocupado. | O assento permanece ocupado e aparece a mensagem "O assento X está ocupado.". | — | Não executado | Francisco Wilson |
| **T09** | RF05 | — | Selecionar A3, B5 e MA1. | Contador mostra "Assentos selecionados: 3". | — | Não executado | Francisco Wilson |
| **T10** | RF06 | — | Selecionar três assentos e clicar em "Limpar seleção". | Todos voltam a disponível; contador 0; resumo vazio. | — | Não executado | Francisco Wilson |
| **T11** | RF06 | — | **Limite:** clicar em "Limpar seleção" sem nenhum assento selecionado. | Nada muda e aparece a mensagem "Nenhum assento selecionado.". | — | Não executado | Francisco Wilson |
| **T12** | RF07 | — | Selecionar A3 e CE1-2 e verificar o resumo. | O resumo mostra os dois assentos com setor e identificação. | — | Não executado | Francisco Wilson |
| **T13** | RF02, RF05 | — | **Limite:** clicar 10 vezes seguidas no mesmo assento disponível. | O assento termina disponível (número par de cliques) e o contador mostra 0. | — | Não executado | Francisco Wilson |
| **T14** | RF02, RF05, RF06, RF07 | — | **Sequência:** selecionar 3 assentos, desmarcar 1, limpar a seleção e selecionar 1 novo assento. | Contador mostra 1 e o resumo mostra somente o último assento. | — | Não executado | Francisco Wilson |
| **T15** | Geral | 07/12/2026 | Abrir a página com o console do navegador aberto (F12). | Página carrega sem erros no console. | Erro no console: o arquivo `script.js`, referenciado no `index.html`, não foi encontrado (`net::ERR_FILE_NOT_FOUND` ao abrir o arquivo localmente; 404 em servidor). | Reprovado | Francisco Wilson |
| **T16** | RF04 | 07/12/2026 | **Limite:** abrir a página em uma janela mais estreita (cerca de 1200 px de largura, por exemplo com o DevTools aberto ao lado). | Todos os setores continuam visíveis, sem rolagem horizontal. | Os camarotes direitos ficam cortados e aparece uma barra de rolagem horizontal. | Reprovado | Francisco Wilson |

Os testes T06 a T14 dependem do arquivo `script.js`, que ainda não existe no repositório. O teste T08 também depende da definição dos assentos inicialmente ocupados: na versão testada, todos os 108 assentos estão como disponíveis.

## 5. Problemas e correções

| Teste | Problema | Causa | Correção | Commit |
|---|---|---|---|---|
| **T15** | Erro ao carregar `script.js`. | O `index.html` já referencia o `script.js`, mas o arquivo ainda não foi criado. | Pendente: criação do `script.js` na implementação do JavaScript. | Pendente |
| **T16** | Camarotes direitos cortados em janelas mais estreitas. | O mapa (camarotes esquerdos, plateia e camarotes direitos) não se ajusta quando a largura da janela diminui. | Pendente: ajuste de responsividade no CSS (DRI, seção 5.6). | Pendente |

## 6. Reexecução dos testes

| Teste | Data | Resultado após correção | Situação |
|---|---|---|---|
| — | — | Nenhuma correção realizada até o momento. | — |

## 7. Conclusão da equipe

> Conclusão parcial, referente à versão testada em 07/12/2026. Será atualizada até a entrega final.

**Principais dificuldades encontradas:**
Ainda em levantamento. Nesta etapa, a principal limitação foi testar a aplicação antes da implementação do JavaScript, o que permitiu validar apenas a estrutura e a organização visual.

**Problemas identificados e corrigidos:**
Foram identificados o erro de carregamento do `script.js` (T15), que deverá ser resolvido com a criação do arquivo, e o corte dos camarotes direitos em janelas mais estreitas (T16). Nenhuma correção foi realizada até o momento.

**Funcionalidades com limitações ou não implementadas:**
- Seleção e desmarcação de assentos (RF02).
- Bloqueio de assentos ocupados (RF03). Ainda não há assentos marcados como ocupados.
- Atualização automática do contador (RF05). Apenas o valor inicial foi verificado.
- Limpeza da seleção (RF06). O botão existe, mas ainda não possui funcionamento.
- Resumo com os assentos escolhidos (RF07). A área existe, mas ainda não é preenchida.
- A legenda dos estados (DRI, seção 5.3) e a área de mensagens previstas no wireframe v0 ainda não aparecem na página.

**O que a equipe aprendeu:**
A ser preenchido ao final do desenvolvimento.

## 8. Histórico de alterações

| Data | Versão | Alteração | Motivo |
|---|---|---|---|
| 07/12/2026 | 1.0 | Criação do relatório, com os testes de RF01, RF04 e RF05 executados, dois problemas registrados (T15 e T16) e os demais testes planejados. | Iniciar a validação da aplicação com a versão disponível. |
