# 🎭 Planejamento JavaScript — Teatro Aurora

## 1. Identificação

| Informação | Descrição |
|---|---|
| *Aplicação* | Teatro Aurora |
| *Documento* | Planejamento das funcionalidades JavaScript |
| *Criação* | 03/12/2026 |
| *Última atualização* | 06/12/2026 |
| *Versão do documento* | 1.2 |
| *Referências* | [DRI](DRI.md) · [Wireframe v0](wireframe.png) |

## 2. Objetivo

O JavaScript será responsável pela interatividade da aplicação, controlando a seleção de assentos, a identificação de lugares ocupados e a atualização das informações exibidas ao usuário.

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

Os nomes de classes, atributos e IDs abaixo correspondem à estrutura HTML atual ou indicam elementos que ainda precisarão ser adicionados.

| RF | Ação do usuário | Elementos HTML | Lógica pretendida | Recursos JS previstos | Responsável |
|---|---|---|---|---|---|
| *RF02* | Clicar em um assento disponível ou já selecionado. | Assentos do mapa (.assento), cada um com seu identificador (data-id). | Identificar o assento clicado. Se estiver disponível, mudar para selecionado. Se estiver selecionado, voltar para disponível. Atualizar a aparência e, em seguida, o contador (RF05) e o resumo (RF07). | Funções, evento de clique (addEventListener), querySelectorAll, condicionais if/else, classList.contains, classList.add e classList.remove. | Caio Salgado |
| *RF03* | Clicar em um assento ocupado. | Assentos com a classe .ocupado; área de mensagens (#mensagens), a ser adicionada ao HTML. | Antes de alterar o estado, verificar se o assento está ocupado. Se estiver, não alterar nada e exibir uma mensagem informando que o assento está ocupado. | Condicional if, classList.contains, return, textContent. | Caio Salgado |
| *RF05* | Selecionar, desmarcar ou limpar assentos. | Contador de selecionados (#quantidade-assentos). | Após cada alteração, contar quantos assentos possuem a classe .selecionado e mostrar esse número na página. A contagem deverá considerar todos os setores. | Função atualizarContador(), querySelectorAll(".assento.selecionado"), propriedade length, textContent. | Caio Salgado |
| *RF06* | Clicar no botão "Limpar seleção". | Botão #limpar-selecao; assentos com a classe .selecionado. | Percorrer todos os assentos selecionados e devolvê-los ao estado disponível. Depois, atualizar o contador e o resumo. Se nenhum assento estiver selecionado, exibir uma mensagem informativa. | Evento de clique no botão, laço for ou forEach, classList.remove, chamadas das funções de atualização. | Caio Salgado |
| *RF07* | Selecionar, desmarcar ou limpar assentos. | Lista do resumo (#lista-assentos). | Após cada alteração, limpar a lista e criar um item para cada assento selecionado, mostrando seu setor e identificador. Se não houver assentos selecionados, exibir uma mensagem informativa. | Função atualizarResumo(), laço de repetição, dataset, createElement e appendChild ou innerHTML. | Caio Salgado |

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
- Exibir uma mensagem quando não houver assentos selecionados.

Exemplos de apresentação:

- Plateia — A3
- Camarote esquerdo 1 — CE1-2
- Camarote direito 3 — CD3-1
- Mezanino — MA5

### 6.5 Limpar seleção — RF06

- Disponibilizar um botão para desmarcar todos os assentos.
- Garantir que somente os assentos selecionados sejam alterados.
- Atualizar o contador e o resumo após a limpeza.
- Exibir uma mensagem caso não exista nenhum assento selecionado.

## 7. Organização prevista do JavaScript

O arquivo script.js será responsável por:

- Identificar os elementos HTML necessários.
- Controlar os estados dos assentos.
- Processar os cliques do usuário.
- Atualizar as informações apresentadas na página.
- Reconhecer o setor ao qual cada assento pertence.

### 7.1 Funções previstas

| Função | Finalidade | Requisitos |
|---|---|---|
| selecionarAssento() | Tratar o clique em um assento. | RF02, RF03 |
| atualizarContador() | Atualizar a quantidade de assentos selecionados. | RF05 |
| atualizarResumo() | Atualizar a lista de assentos escolhidos. | RF07 |
| limparSelecao() | Desmarcar todos os assentos selecionados. | RF06 |
| mostrarMensagem() | Exibir avisos ao usuário. | RF03, RF06 |

## 8. Eventos utilizados

| Evento | Elemento | Finalidade | Requisitos |
|---|---|---|---|
| click | Assentos | Selecionar ou desmarcar assentos. | RF02, RF03 |
| click | Botão "Limpar seleção" | Desmarcar todos os assentos selecionados. | RF06 |

## 9. Regras de funcionamento

1. Um assento ocupado nunca poderá ser selecionado. (RF03)
2. Um assento disponível poderá ser selecionado. (RF02)
3. Um assento selecionado poderá ser desmarcado. (RF02)
4. A identificação de cada assento deverá ser única. (RF01)
5. O contador deverá refletir a quantidade atual de assentos selecionados em todos os setores. (RF05)
6. O resumo deverá apresentar somente os assentos selecionados. (RF07)
7. Limpar a seleção deverá devolver todos os assentos selecionados ao estado disponível. (RF06)
8. Os assentos dos camarotes deverão ser tratados individualmente, mesmo pertencendo ao mesmo compartimento. (RF02, RF03)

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

## 12. Histórico de alterações

| Data | Versão | Alteração | Motivo |
|---|---|---|---|
| 03/12/2026 | 1.0 | Criação do planejamento inicial JavaScript, com a tabela de planejamento de RF02, RF03, RF05, RF06 e RF07. | Planejar as funcionalidades antes da implementação. |
| 04/12/2026 | 1.1 | Atualização da quantidade de assentos para 108 e definição de identificadores individuais para os assentos dos camarotes. | Alinhar o planejamento à DRI atualizada e ao wireframe v0. |
| 06/12/2026 | 1.2 | Alinhamento dos identificadores HTML previstos no planejamento com a estrutura atual do projeto. | Evitar divergências entre o planejamento e a implementação JavaScript. |