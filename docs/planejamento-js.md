# 🎭 Planejamento JavaScript — Teatro Aurora

## 1. Identificação

| Informação | Descrição |
|---|---|
| **Aplicação** | Teatro Aurora |
| **Documento** | Planejamento das funcionalidades JavaScript |
| **Criação** | 03/12/2026 |
| **Última atualização** | 03/12/2026 |
| **Versão do documento** | 1.0 |
| **Referências** | [DRI](DRI.md) · [Wireframe v0](wireframe.png) |

## 2. Objetivo

O JavaScript será responsável pela interatividade da aplicação, controlando a seleção de assentos, a identificação de lugares ocupados e a atualização das informações exibidas ao usuário.

Este documento descreve o raciocínio previsto para cada requisito funcional que envolve JavaScript. Ele não contém código e deverá ser concluído antes da implementação das funcionalidades correspondentes.

## 3. Requisitos funcionais e uso de JavaScript

| ID | Requisito (DRI) | Envolve JavaScript? |
|---|---|---|
| **RF01** | Apresentar um mapa de assentos com identificação individual. | Não. O mapa e os identificadores serão estruturados no HTML e organizados com Flexbox no CSS. |
| **RF02** | Selecionar e desmarcar assentos disponíveis por meio de cliques. | Sim. |
| **RF03** | Impedir a seleção de assentos ocupados. | Sim. |
| **RF04** | Visualizar os diferentes setores do teatro e seus assentos. | Não. Conforme o wireframe v0, plateia, camarotes e mezanino aparecem juntos na página. |
| **RF05** | Atualizar automaticamente a quantidade de assentos selecionados. | Sim. |
| **RF06** | Remover todos os assentos selecionados de uma só vez. | Sim. |
| **RF07** | Apresentar um resumo com a identificação dos assentos escolhidos. | Sim. |

## 4. Tabela de planejamento

Os nomes de classes e IDs abaixo são previstos e poderão ser ajustados para corresponder à estrutura HTML final.

| RF | Ação do usuário | Elementos HTML | Lógica pretendida | Recursos JS previstos | Responsável |
|---|---|---|---|---|---|
| **RF02** | Clicar em um assento disponível ou já selecionado. | Assentos do mapa (`.assento`), cada um com seu identificador (ex.: `data-id="A3"`). | Identificar o assento clicado. Se estiver disponível, mudar para selecionado. Se estiver selecionado, voltar para disponível. Atualizar a aparência do assento e, em seguida, o contador (RF05) e o resumo (RF07). | Funções, evento de clique (`onclick` ou `addEventListener`), `querySelectorAll`, condicionais `if/else`, `classList.contains`, `classList.add` e `classList.remove`. | Caio Salgado |
| **RF03** | Clicar em um assento ocupado. | Assentos com a classe `.ocupado`; área de mensagens (`#mensagens`). | Antes de alterar o estado, verificar se o assento está ocupado. Se estiver, não alterar nada e exibir a mensagem "O assento X está ocupado.". | Condicional `if`, `classList.contains`, `return` para interromper a função, `textContent`. | Caio Salgado |
| **RF05** | Selecionar, desmarcar ou limpar assentos. | Contador de selecionados (`#contador`). | Após cada alteração, contar quantos assentos possuem a classe `.selecionado` e mostrar esse número na página. | Função `atualizarContador()`, `querySelectorAll(".assento.selecionado")`, propriedade `length`, `textContent`. | Caio Salgado |
| **RF06** | Clicar no botão "Limpar seleção". | Botão `#btn-limpar`; assentos com a classe `.selecionado`. | Percorrer todos os assentos selecionados e devolvê-los ao estado disponível. Depois, atualizar o contador e o resumo. Se nenhum assento estiver selecionado, exibir a mensagem "Nenhum assento selecionado.". | Evento de clique no botão, laço `for` ou `forEach`, `classList.remove`, chamada das funções de atualização. | Caio Salgado |
| **RF07** | Selecionar, desmarcar ou limpar assentos. | Lista do resumo (`#lista-resumo`). | Após cada alteração, limpar a lista e criar um item para cada assento selecionado, mostrando seu setor e identificador (ex.: "Plateia — A3"). Se não houver assentos selecionados, exibir "Nenhum assento selecionado.". | Função `atualizarResumo()`, laço de repetição, `dataset` para ler o identificador e o setor, `createElement` e `appendChild` ou `innerHTML`. | Caio Salgado |

## 5. Funcionalidades planejadas

### 5.1 Seleção de assentos — RF02 e RF03
- Permitir selecionar um assento disponível ao clicar nele.
- Permitir desmarcar um assento já selecionado.
- Impedir a seleção de assentos ocupados e avisar o usuário.

### 5.2 Identificação dos assentos — RF01
- Cada assento terá um identificador individual, conforme o wireframe v0:
  - Plateia: fileiras A a E, lugares 1 a 12 (ex.: A1, E12).
  - Camarotes: CE1 a CE4 (esquerda) e CD1 a CD4 (direita).
  - Mezanino: fileiras MA e MB, lugares 1 a 12 (ex.: MA1, MB12).
- Os assentos poderão apresentar três estados:
  - Disponível.
  - Selecionado.
  - Ocupado.

### 5.3 Contador de assentos — RF05
- Mostrar a quantidade de assentos selecionados.
- Atualizar o contador automaticamente após cada alteração.

### 5.4 Resumo da seleção — RF07
- Exibir os identificadores dos assentos selecionados.
- Atualizar o resumo sempre que houver uma alteração.

### 5.5 Limpar seleção — RF06
- Disponibilizar um botão para desmarcar todos os assentos.
- Atualizar o contador e o resumo após a limpeza.

## 6. Organização prevista do JavaScript

O arquivo `script.js` será responsável por:

- Identificar os elementos HTML necessários.
- Controlar os estados dos assentos.
- Processar os cliques do usuário.
- Atualizar as informações apresentadas na página.

Funções previstas:

| Função | Finalidade | Requisitos |
|---|---|---|
| `selecionarAssento()` | Tratar o clique em um assento. | RF02, RF03 |
| `atualizarContador()` | Atualizar a quantidade de assentos selecionados. | RF05 |
| `atualizarResumo()` | Atualizar a lista de assentos escolhidos. | RF07 |
| `limparSelecao()` | Desmarcar todos os assentos selecionados. | RF06 |
| `mostrarMensagem()` | Exibir avisos ao usuário. | RF03, RF06 |

## 7. Eventos utilizados

| Evento | Elemento | Finalidade | Requisitos |
|---|---|---|---|
| `click` | Assentos | Selecionar ou desmarcar assentos. | RF02, RF03 |
| `click` | Botão "Limpar seleção" | Desmarcar todos os assentos selecionados. | RF06 |

## 8. Regras de funcionamento

1. Um assento ocupado nunca poderá ser selecionado. (RF03)
2. Um assento disponível poderá ser selecionado. (RF02)
3. Um assento selecionado poderá ser desmarcado. (RF02)
4. O contador deverá refletir a quantidade atual de assentos selecionados. (RF05)
5. O resumo deverá apresentar somente os assentos selecionados. (RF07)
6. Limpar a seleção deverá devolver todos os assentos selecionados ao estado disponível. (RF06)

## 9. Limitações

- Não haverá banco de dados.
- As reservas serão apenas simuladas.
- A seleção não será armazenada permanentemente.
- Não haverá processamento de pagamentos.

## 10. Revisões

Registro das mudanças significativas entre o planejamento e a implementação.

| Data | Requisito | Mudança | Motivo |
|---|---|---|---|
| — | — | Nenhuma revisão até o momento. | A implementação ainda não foi iniciada. |

## 11. Histórico de alterações

| Data | Versão | Alteração | Motivo |
|---|---|---|---|
| 03/12/2026 | 1.0 | Criação do planejamento inicial JavaScript, com a tabela de planejamento de RF02, RF03, RF05, RF06 e RF07. | Planejar as funcionalidades antes da implementação. |
