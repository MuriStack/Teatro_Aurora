# 🎭 Planejamento JavaScript — Teatro Aurora

## 1. Identificação

| Informação | Descrição |
|---|---|
| *Aplicação* | Teatro Aurora |
| *Documento* | Planejamento das funcionalidades JavaScript |
| *Criação* | 03/12/2026 |
| *Última atualização* | 14/12/2026 |
| *Versão do documento* | 1.4 |
| *Referências* | [DRI](DRI.md) · [Wireframe v0](wireframe.png) · [Wireframe v1](wireframe-v1.png) |

## 2. Objetivo

O JavaScript será responsável pela interatividade da aplicação, controlando a seleção de assentos, a identificação de lugares ocupados, a atualização das informações exibidas ao usuário e o cálculo do valor total da reserva.

Este documento descreve o raciocínio previsto para cada requisito funcional que envolve JavaScript. Ele não contém a implementação do código, mas orienta o desenvolvimento das funcionalidades correspondentes.

A aplicação contará com 108 assentos distribuídos entre plateia, camarotes e mezanino. Todos os assentos deverão possuir identificação individual e poderão apresentar os estados disponível, selecionado ou ocupado.

## 3. Requisitos funcionais e uso de JavaScript

| ID | Requisito (DRI) | Envolve JavaScript? |
|---|---|---|
| *RF01* | Apresentar um mapa de assentos com identificação individual. | Não. O mapa e os identificadores serão estruturados no HTML e organizados com Flexbox no CSS. |
| *RF02* | Selecionar e desmarcar assentos disponíveis por meio de cliques. | Sim. |
| *RF03* | Impedir a seleção de assentos ocupados. | Sim. |
| *RF04* | Visualizar os diferentes setores do teatro e seus assentos. | Não. Conforme o wireframe v0, plateia, camarotes e mezanino aparecem juntos na página. |
| *RF05* | Atualizar automaticamente a quantidade de assentos selecionados. | Sim. |
| *RF06* | Remover todos os assentos selecionados de uma só vez. | Sim. |
| *RF07* | Apresentar um resumo com a identificação dos assentos escolhidos. | Sim. |
| *Resumo da reserva* | Calcular o valor total da reserva (DRI, seção 5.5). | Sim. |
| *Confirmar reserva* | Confirmar a reserva simulada dos assentos selecionados (DRI, seção 5.4, regras 9 e 10). | Sim. |

## 4. Identificação dos assentos

A aplicação terá 108 assentos, organizados em três setores.

| Setor | Identificação | Organização | Quantidade |
|---|---|---|---:|
| Plateia | A1 até E12 | Cinco fileiras com doze assentos cada. | 60 |
| Camarotes esquerdos | CE1-1 até CE4-3 | Quatro camarotes com três assentos cada. | 12 |
| Camarotes direitos | CD1-1 até CD4-3 | Quatro camarotes com três assentos cada. | 12 |
| Mezanino | MA1 até MA12 e MB1 até MB12 | Duas fileiras com doze assentos cada. | 24 |
| *Total* | — | — | *108* |

### 4.1 Padrão de identificação

Cada assento deverá possuir um identificador único.

- *Plateia:* A1 até A12, B1 até B12, C1 até C12, D1 até D12 e E1 até E12.
- *Camarotes esquerdos:* CE1-1, CE1-2, CE1-3 até CE4-1, CE4-2 e CE4-3.
- *Camarotes direitos:* CD1-1, CD1-2, CD1-3 até CD4-1, CD4-2 e CD4-3.
- *Mezanino:* MA1 até MA12 e MB1 até MB12.

Nos camarotes, o código antes do hífen identifica o compartimento e o número depois do hífen identifica o assento.

Exemplos:
- CE1-1: primeiro assento do camarote esquerdo 1.
- CE1-2: segundo assento do camarote esquerdo 1.
- CD3-3: terceiro assento do camarote direito 3.

Essa identificação permitirá que cada lugar seja selecionado, desmarcado e reconhecido individualmente.

## 5. Tabela de planejamento

Os nomes de classes, atributos e IDs abaixo correspondem à estrutura HTML atual. As mudanças em relação ao planejamento inicial estão registradas na seção 11.

| RF | Ação do usuário | Elementos HTML | Lógica pretendida | Recursos JS previstos | Responsável |
|---|---|---|---|---|---|
| *RF02* | Clicar em um assento disponível ou já selecionado. | Assentos do mapa (.assento), cada um com seu identificador (data-id). | Identificar o assento clicado (this). Se ele já estiver na lista assentosSelecionados, retirar da lista e voltar para disponível. Se não estiver, colocar na lista e mudar para selecionado. Em seguida, atualizar o resumo (RF05 e RF07). | Evento de clique (addEventListener), querySelectorAll, this, array com push, indexOf e splice, condicionais if/else, classList.add e classList.remove. | Caio Salgado |
| *RF03* | Clicar em um assento ocupado. | Assentos com a classe .ocupado; área de mensagens (#mensagens). | Antes de alterar o estado, verificar se o assento está ocupado. Se estiver, não alterar nada e exibir "O assento X está ocupado.". | Condicional if, classList.contains, return, função mostrarMensagem() com textContent. | Caio Salgado |
| *RF05* | Selecionar, desmarcar ou limpar assentos. | Campo de quantidade (#quantidade-assentos). | Após cada alteração, mostrar quantos assentos estão na lista assentosSelecionados, considerando todos os setores. | Função atualizarResumo(), propriedade length, textContent. | Caio Salgado |
| *RF06* | Clicar no botão "Limpar seleção". | Botão #limpar-selecao; lista assentosSelecionados; área de mensagens (#mensagens). | Se a lista estiver vazia, exibir "Nenhum assento selecionado." e não alterar nada. Se não estiver, devolver cada assento da lista ao estado disponível, esvaziar a lista e atualizar o resumo. | Evento de clique no botão, condicional if, laço for, classList.remove, atualizarResumo() e mostrarMensagem(). | Caio Salgado |
| *RF07* | Selecionar, desmarcar ou limpar assentos. | Campo de assentos selecionados (#assentos-selecionados). | Após cada alteração, descobrir o setor de cada assento pela section em que ele está e mostrar os assentos agrupados por setor, por exemplo "Plateia: A5, Mezanino: MA1". Se não houver assentos selecionados, mostrar "Nenhum". | Função atualizarResumo(), laço for, dataset, closest("section"), classList.contains, função adicionarNaLista(), textContent. | Caio Salgado |
| *Resumo da reserva* | Selecionar, desmarcar ou limpar assentos. | Campo do valor total (#valor-total). | Multiplicar a quantidade de assentos pelo valor unitário de R$ 15,00 e mostrar o resultado no formato R$ 0,00. | Variável valorUnitario, toFixed(2), replace e textContent, dentro de atualizarResumo(). | Caio Salgado |
| *Confirmar reserva* | Clicar no botão "Confirmar reserva". | Botão #confirmar-reserva; lista assentosSelecionados; campos #assentos-selecionados e #valor-total; área de mensagens (#mensagens). | Se a lista estiver vazia, exibir "Nenhum assento selecionado." e não alterar nada. Se não estiver, exibir "RESERVA CONFIRMADA!", seguida dos assentos confirmados de cada setor em linhas separadas (por exemplo, "Assentos da plateia: A5, B5") e do valor total, trocar cada assento da lista de selecionado para ocupado, esvaziar a lista e atualizar o resumo. | Evento de clique no botão, condicional if, laço for, classList.remove e classList.add, innerHTML, atualizarResumo() e mostrarMensagem(). | Caio Salgado |

## 6. Funcionalidades planejadas

### 6.1 Seleção de assentos — RF02 e RF03

- Permitir selecionar um assento disponível ao clicar nele.
- Permitir desmarcar um assento já selecionado.
- Impedir a seleção de assentos ocupados e avisar o usuário.
- Aplicar a mesma lógica aos assentos da plateia, dos camarotes e do mezanino.
- Garantir que cada assento seja tratado individualmente.

### 6.2 Identificação dos assentos — RF01

Cada assento terá um identificador individual, conforme a DRI e o wireframe v0:

- Plateia: 60 assentos, distribuídos nas fileiras A até E.
- Camarotes esquerdos: 12 assentos, distribuídos nos compartimentos CE1 até CE4.
- Camarotes direitos: 12 assentos, distribuídos nos compartimentos CD1 até CD4.
- Mezanino: 24 assentos, distribuídos nas fileiras MA e MB.

Os assentos poderão apresentar três estados:

- Disponível.
- Selecionado.
- Ocupado.

### 6.3 Contador de assentos — RF05

- Mostrar a quantidade de assentos selecionados.
- Atualizar o contador automaticamente após cada alteração.
- Considerar os assentos selecionados de todos os setores.
- Apresentar zero quando não houver assentos selecionados.

### 6.4 Resumo da seleção — RF07

- Exibir os identificadores dos assentos selecionados.
- Identificar o setor correspondente a cada assento.
- Atualizar o resumo sempre que houver uma alteração.
- Exibir "Nenhum" quando não houver assentos selecionados.

Exemplo de apresentação:

- Plateia: A5, B5, Mezanino: MA1, Camarote: CE1-2, CD3-3

### 6.5 Limpar seleção — RF06

- Disponibilizar um botão para desmarcar todos os assentos.
- Garantir que somente os assentos selecionados sejam alterados.
- Atualizar o contador e o resumo após a limpeza.
- Exibir uma mensagem caso não exista nenhum assento selecionado.

### 6.6 Valor da reserva — DRI, seção 5.5

- Considerar o valor unitário de R$ 15,00 para todos os assentos.
- Mostrar o valor total, que é a quantidade de assentos multiplicada pelo valor unitário.
- Atualizar o valor total junto com a quantidade e o resumo.
- Mostrar R$ 0,00 quando não houver assentos selecionados.

### 6.7 Confirmar reserva — DRI, seção 5.4

- Disponibilizar o botão "Confirmar reserva" no resumo, antes do botão "Limpar seleção".
- Mostrar a mensagem "RESERVA CONFIRMADA!" com os assentos confirmados de cada setor, em linhas separadas, e o valor total.
- Marcar os assentos confirmados como ocupados, para que não possam ser selecionados de novo.
- Limpar a seleção e zerar o resumo depois da confirmação.
- Exibir uma mensagem caso não exista nenhum assento selecionado.
- A reserva não será salva: ao recarregar a página, o mapa volta ao estado inicial.

## 7. Organização prevista do JavaScript

O arquivo script.js será responsável por:

- Identificar os elementos HTML necessários.
- Controlar os estados dos assentos.
- Processar os cliques do usuário.
- Atualizar as informações apresentadas na página.
- Reconhecer o setor ao qual cada assento pertence.

### 7.1 Funções

| Função | Finalidade | Requisitos |
|---|---|---|
| mostrarMensagem() | Exibir avisos ao usuário na área #mensagens. | RF03, RF06, confirmar reserva |
| adicionarNaLista() | Juntar os identificadores de um setor, separados por vírgula. | RF07 |
| atualizarResumo() | Atualizar a quantidade, os assentos por setor e o valor total. | RF05, RF07, resumo da reserva |

O clique nos assentos (RF02 e RF03) e os cliques nos botões "Limpar seleção" (RF06) e "Confirmar reserva" são tratados diretamente nos eventos, sem funções separadas.

## 8. Eventos utilizados

| Evento | Elemento | Finalidade | Requisitos |
|---|---|---|---|
| click | Assentos | Selecionar ou desmarcar assentos, ou avisar que o assento está ocupado. | RF02, RF03 |
| click | Botão "Limpar seleção" | Desmarcar todos os assentos selecionados, ou avisar que não há seleção. | RF06 |
| click | Botão "Confirmar reserva" | Confirmar a reserva e marcar os assentos como ocupados, ou avisar que não há seleção. | Confirmar reserva |

## 9. Regras de funcionamento

1. Um assento ocupado nunca poderá ser selecionado. (RF03)
2. Um assento disponível poderá ser selecionado. (RF02)
3. Um assento selecionado poderá ser desmarcado. (RF02)
4. A identificação de cada assento deverá ser única. (RF01)
5. O contador deverá refletir a quantidade atual de assentos selecionados em todos os setores. (RF05)
6. O resumo deverá apresentar somente os assentos selecionados. (RF07)
7. Limpar a seleção deverá devolver todos os assentos selecionados ao estado disponível. (RF06)
8. Os assentos dos camarotes deverão ser tratados individualmente, mesmo pertencendo ao mesmo compartimento. (RF02, RF03)
9. O valor total deverá ser sempre a quantidade de assentos selecionados multiplicada por R$ 15,00. (Resumo da reserva)
10. Confirmar a reserva deverá transformar os assentos selecionados em ocupados e limpar a seleção. (Confirmar reserva)

## 10. Limitações

- Não haverá banco de dados.
- As reservas serão apenas simuladas.
- A seleção não será armazenada permanentemente.
- Não haverá processamento de pagamentos.

## 11. Revisões

Registro das mudanças significativas entre o planejamento e a implementação.

| Data | Requisito | Mudança | Motivo |
|---|---|---|---|
| 04/12/2026 | RF01, RF02, RF03, RF05 e RF07 | Atualização da identificação dos camarotes para três assentos individuais por compartimento. | Adequação à quantidade de assentos apresentada no wireframe e definida na DRI. |
| 06/12/2026 | RF02, RF03, RF05, RF06 e RF07 | Alinhamento dos IDs dos elementos HTML previstos no planejamento com os identificadores presentes no index.html. | Manter a correspondência entre o planejamento JavaScript e a estrutura HTML atual. |
| 13/12/2026 | Resumo da reserva | Inclusão do valor unitário (R$ 15,00) e do valor total no resumo, em #valor-total. | Decisão da equipe ao montar o resumo da reserva (issue #2). |
| 13/12/2026 | RF05 e RF07 | O contador passou a ser atualizado dentro de atualizarResumo(), usando a lista assentosSelecionados, e a função atualizarContador() foi retirada. O resumo deixou de ser uma lista (#lista-assentos com createElement) e passou a ser um texto em #assentos-selecionados. | Simplificar o código e acompanhar o novo layout do resumo da reserva. |
| 14/12/2026 | RF03, RF06 e RF07 | Criadas as funções mostrarMensagem() e adicionarNaLista(). O botão "Limpar seleção" passou a ficar sempre ativo e a avisar quando não há seleção. O resumo passou a agrupar os assentos por setor. | Corrigir os testes T08, T11 e T12 do relatório de testes (issue #3). |
| 14/12/2026 | Confirmar reserva | Inclusão do botão "Confirmar reserva" (#confirmar-reserva), que confirma a reserva simulada e marca os assentos como ocupados. | Pedido da equipe para finalizar a reserva (issue #6). |

## 12. Histórico de alterações

| Data | Versão | Alteração | Motivo |
|---|---|---|---|
| 03/12/2026 | 1.0 | Criação do planejamento inicial JavaScript, com a tabela de planejamento de RF02, RF03, RF05, RF06 e RF07. | Planejar as funcionalidades antes da implementação. |
| 04/12/2026 | 1.1 | Atualização da quantidade de assentos para 108 e definição de identificadores individuais para os assentos dos camarotes. | Alinhar o planejamento à DRI atualizada e ao wireframe v0. |
| 06/12/2026 | 1.2 | Alinhamento dos identificadores HTML previstos no planejamento com a estrutura atual do projeto. | Evitar divergências entre o planejamento e a implementação JavaScript. |
| 14/12/2026 | 1.3 | Atualização da tabela de planejamento, das funções e dos eventos conforme o script.js final, inclusão do valor da reserva (R$ 15,00 por assento) e registro das revisões de 13/12 e 14/12. | Deixar o planejamento igual ao que foi implementado e testado. |
| 14/12/2026 | 1.4 | Inclusão do botão "Confirmar reserva" na tabela de planejamento, nas funcionalidades (6.7), nos eventos, nas regras e nas revisões; inclusão do wireframe v1 nas referências; atualização da mensagem de confirmação para o formato por setor, com o valor total, e retirada do rótulo .rotulo-reserva, que saiu da página. | Planejar o botão antes da implementação (issue #6) e acompanhar o novo layout. |
