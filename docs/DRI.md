
# 🎭 DRI — Teatro Aurora

> **A tradição dos grandes espetáculos em uma experiência digital.**

## 1. Identificação do projeto

| Informação | Descrição |
|---|---|
| **Aplicação** | Teatro Aurora |
| **Categoria** | Sistema web interativo |
| **Contexto** | Visualização e reserva simulada de assentos |
| **Criação** | 02/12/2026 |
| **Última atualização** | 02/12/2026 |
| **Versão do documento** | 1.0 |

### Equipe de desenvolvimento

| Integrante | Responsabilidade principal |
|---|---|
| [Murilo Belizário](https://github.com/MuriStack) | Desenvolvimento CSS e estilização |
| [Miguel Ávila](https://github.com/MiguelStack) | Estruturação HTML |
| [Francisco Wilson](https://github.com/WilsonStack) | Documentação, planejamento e testes |
| [Caio Salgado](https://github.com/CaioStack) | Desenvolvimento JavaScript e funcionalidades |

## 2. Apresentação e proposta da aplicação

O **Teatro Aurora** é uma aplicação web interativa que busca transportar a experiência de escolha de assentos de um teatro clássico para o ambiente digital. Inspirado na arquitetura dos tradicionais teatros europeus, o projeto propõe unir a elegância dos espaços históricos à praticidade e à interatividade de uma aplicação moderna.

A interface será desenvolvida para representar visualmente um teatro, com diferentes setores e níveis de assentos, como plateia, camarotes e mezanino. A identidade visual buscará transmitir a atmosfera dos grandes espetáculos, utilizando referências como cortinas de veludo, detalhes dourados, lustres e elementos arquitetônicos ornamentados.

Por meio da aplicação, o usuário poderá explorar os setores, visualizar individualmente os assentos e identificar quais estão disponíveis, ocupados ou selecionados. Também poderá escolher e desmarcar lugares, acompanhar a quantidade selecionada e consultar um resumo de suas escolhas.

O sistema terá finalidade acadêmica e demonstrativa. Portanto, a reserva será simulada, sem processamento de pagamentos ou confirmação de reservas reais.

## 3. Requisitos funcionais

Os requisitos funcionais descrevem as operações que a aplicação deverá oferecer ao usuário.

| ID | Requisito |
|---|---|
| **RF01** | Apresentar um mapa de assentos com identificação individual de cada lugar. |
| **RF02** | Permitir selecionar e desmarcar assentos disponíveis por meio de cliques. |
| **RF03** | Impedir a seleção de assentos identificados como ocupados. |
| **RF04** | Permitir visualizar os diferentes setores do teatro e seus respectivos assentos. |
| **RF05** | Atualizar automaticamente a quantidade de assentos selecionados sempre que houver uma alteração na seleção. |
| **RF06** | Disponibilizar uma ação para remover todos os assentos selecionados de uma só vez. |
| **RF07** | Apresentar um resumo contendo a identificação dos assentos escolhidos pelo usuário. |

## 4. Requisitos técnicos

Os requisitos técnicos estabelecem as tecnologias e os critérios que deverão orientar a implementação da aplicação.

| ID | Tecnologia | Requisito |
|---|---|---|
| **RT01** | HTML5 | Utilizar elementos semânticos para estruturar e organizar o conteúdo da página. |
| **RT02** | CSS3 | Utilizar Flexbox na construção e organização do mapa de assentos. |
| **RT03** | JavaScript | Implementar a lógica de seleção, desmarcação, identificação e atualização dos assentos. |

### Diretrizes de desenvolvimento

- Utilizar HTML, CSS e JavaScript puros, sem frameworks ou bibliotecas externas.
- Manter a estrutura, a estilização e a lógica da aplicação em arquivos separados.
- Adotar nomes claros e consistentes para classes, identificadores e variáveis.
- Manter o código organizado, indentado e de fácil manutenção.

## 5. Escopo e decisões iniciais

Esta seção registra as decisões que orientarão o desenvolvimento inicial e delimita as características previstas para a aplicação.

### 5.1 Organização do teatro

| Elemento | Definição inicial |
|---|---|
| **Plateia** | Setor principal, localizado no nível inferior do teatro. |
| **Camarotes** | Espaços laterais elevados, inspirados nos teatros clássicos. |
| **Mezanino** | Setor superior destinado à representação de assentos em outro nível. |
| **Identificação dos assentos** | Cada lugar deverá possuir um identificador individual. |

### 5.2 Funcionamento da seleção

| Elemento | Comportamento esperado |
|---|---|
| **Disponível** | Poderá ser selecionado pelo usuário. |
| **Selecionado** | Deverá apresentar uma diferenciação visual e integrar o resumo da escolha. |
| **Ocupado** | Não poderá ser selecionado. |
| **Desmarcação** | Um assento selecionado poderá voltar ao estado disponível. |

### 5.3 Limites do projeto

**O que estará incluído:**

- Representação visual dos setores e assentos.
- Identificação dos estados dos lugares.
- Seleção e desmarcação de assentos.
- Resumo das escolhas realizadas.
- Simulação do processo de reserva.

**O que não estará incluído inicialmente:**

- Cadastro e autenticação de usuários.
- Banco de dados ou armazenamento permanente de reservas.
- Processamento de pagamentos.
- Confirmação de reservas reais.

### 5.4 Decisões pendentes

Algumas definições serão estabelecidas durante o planejamento e o desenvolvimento.

| Questão | Situação |
|---|---|
| Quantidade total de assentos | A definir pela equipe. |
| Distribuição dos assentos por setor | A definir pela equipe. |
| Identificação das fileiras e dos lugares | A definir pela equipe. |
| Distribuição inicial dos assentos ocupados | A definir pela equipe. |
| Organização visual definitiva dos setores | A definir após o wireframe. |

## 6. Histórico de alterações

O histórico registra a evolução do documento e as decisões incorporadas ao longo do desenvolvimento.

| Data | Versão | Alteração | Motivo |
|---|---|---|---|
| 02/12/2026 | 1.0 | Criação da DRI, apresentação da proposta e definição inicial dos requisitos e do escopo. | Estabelecer a base de planejamento da aplicação. |