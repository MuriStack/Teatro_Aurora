# DRI — Teatro Aurora

## 1. Identificação

**Nome da aplicação:** Teatro Aurora  
**Contexto escolhido:** Sistema de visualização e reserva simulada de assentos em um teatro clássico.  
**Data de criação:** 02/12/2026  
**Última atualização:** 02/12/2026

### Integrantes e responsabilidades

| Integrante | Usuário do GitHub | Responsabilidade principal |
|---|---|---|
| Murilo Maciel Belizário | MuriStack | Desenvolvimento CSS e estilização |
| Francisco Wilson Barbosa Souza (Wilson) | WilsonStack | Documentação, planejamento e testes |
| Miguel Ávila Freitas | MiguelStack | Estruturação HTML |
| Caio Salgado Marques | CaioStack | Funcionalidades JavaScript |

## 2. Descrição da aplicação

O Teatro Aurora será uma aplicação web interativa que simula um sistema de visualização e reserva de assentos em um teatro de arquitetura clássica. A proposta é proporcionar uma experiência visual inspirada nos teatros históricos europeus, com elementos como cortinas de veludo, detalhes dourados, camarotes e diferentes níveis de assentos.

A aplicação permitirá que o usuário visualize os lugares disponíveis, ocupados e selecionados, escolha seus assentos e acompanhe as informações referentes à sua seleção. O sistema terá finalidade demonstrativa e simulará o processo de reserva, sem realizar transações financeiras ou reservas reais.

## 3. Requisitos funcionais

| ID | Descrição |
|---|---|
| RF01 | A aplicação deverá apresentar um mapa de lugares identificados individualmente. |
| RF02 | A aplicação deverá permitir selecionar e desmarcar lugares disponíveis por meio de cliques. |
| RF03 | A aplicação deverá impedir a seleção de lugares previamente ocupados. |
| RF04 | A aplicação deverá permitir visualizar os diferentes setores do teatro e seus respectivos lugares. |
| RF05 | A aplicação deverá atualizar automaticamente a quantidade de lugares selecionados. |
| RF06 | A aplicação deverá permitir remover todos os lugares selecionados de uma só vez. |
| RF07 | A aplicação deverá apresentar um resumo dos lugares escolhidos pelo usuário. |

## 4. Requisitos técnicos

| ID | Tecnologia | Requisito |
|---|---|---|
| RT01 | HTML | Utilizar tags semânticas para estruturar e organizar a página. |
| RT02 | CSS | Utilizar Flexbox na construção e organização do mapa de lugares. |
| RT03 | JavaScript | Implementar a lógica de funcionamento e interatividade da aplicação. |

A aplicação será desenvolvida utilizando HTML, CSS e JavaScript puros, sem a utilização de frameworks ou bibliotecas externas.

## 5. Decisões iniciais da equipe

| Questão | Decisão inicial |
|---|---|
| Quantos lugares haverá no mapa? | A definir pela equipe. |
| Como serão identificados? | Cada lugar terá uma identificação individual. |
| Como serão organizados? | Em setores que representam os diferentes níveis do teatro. |
| Quais setores estarão disponíveis? | Plateia, camarotes e mezanino. |
| Como o usuário identificará os estados dos lugares? | Por meio de diferenças visuais entre lugares disponíveis, selecionados e ocupados. |
| Quais informações serão apresentadas na página? | Mapa de assentos, identificação dos setores e resumo da seleção. |
| A reserva será real? | Não. O sistema terá caráter demonstrativo e simulará a reserva. |

## 6. Histórico de alterações

| Data | Alteração realizada | Motivo |
|---|---|---|
| 02/12/2026 | Criação da estrutura inicial da DRI e definição preliminar da proposta da aplicação. | Organizar os requisitos e as decisões iniciais do projeto. |