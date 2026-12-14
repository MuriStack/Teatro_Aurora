
# 🎭 DRI — Teatro Aurora

> **A tradição dos grandes espetáculos em uma experiência digital.**

## 1. Identificação do projeto

| Informação | Descrição |
|---|---|
| **Aplicação** | Teatro Aurora |
| **Categoria** | Sistema web interativo |
| **Contexto** | Visualização e reserva simulada de assentos em um teatro |
| **Instituição** | Instituto Federal de Educação, Ciência e Tecnologia do Ceará (IFCE) — Campus Maranguape |
| **Disciplina** | WEB-I |
| **Professor** | Thomaz Maia de Almeida |
| **Criação** | 02/12/2026 |
| **Última atualização** | 14/12/2026 |
| **Versão do documento** | 1.4 |

### 1.1 Equipe de desenvolvimento

| Integrante | Responsabilidade principal |
|---|---|
| [Murilo Belizário](https://github.com/MuriStack) | Desenvolvimento CSS e estilização da interface. |
| [Miguel Ávila](https://github.com/MiguelStack) | Estruturação e desenvolvimento HTML. |
| [Francisco Wilson](https://github.com/WilsonStack) | Documentação, planejamento, organização e testes. |
| [Caio Salgado](https://github.com/CaioStack) | Desenvolvimento JavaScript e implementação das funcionalidades. |

## 2. Apresentação e proposta da aplicação

O **Teatro Aurora** é uma aplicação web interativa que busca transportar a experiência de escolha de assentos de um teatro clássico para o ambiente digital. Inspirado na arquitetura dos tradicionais teatros europeus, o projeto propõe unir a elegância dos espaços históricos à praticidade e à interatividade de uma aplicação moderna.

A interface representará visualmente um teatro, com diferentes setores e níveis de assentos, incluindo plateia, camarotes e mezanino. A identidade visual será inspirada na atmosfera dos grandes espetáculos, utilizando elementos como cortinas de veludo, detalhes dourados, lustres e estruturas arquitetônicas ornamentadas.

Por meio da aplicação, o usuário poderá visualizar os setores, identificar individualmente os assentos e verificar quais estão disponíveis, ocupados ou selecionados. Também poderá selecionar e desmarcar lugares, acompanhar a quantidade de assentos escolhidos e consultar um resumo de sua seleção, com o valor total da reserva simulada, e confirmar essa reserva pelo botão "Confirmar reserva".

O projeto possui finalidade acadêmica e demonstrativa. Portanto, o processo de reserva será simulado, sem processamento de pagamentos ou confirmação de reservas reais.

## 3. Requisitos funcionais

Os requisitos funcionais descrevem as operações e funcionalidades que a aplicação deverá oferecer ao usuário.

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

### 4.1 Diretrizes de desenvolvimento

- Utilizar HTML, CSS e JavaScript puros, sem frameworks ou bibliotecas externas.
- Manter a estrutura, a estilização e a lógica da aplicação em arquivos separados.
- Adotar nomes claros e consistentes para classes, identificadores e variáveis.
- Manter o código organizado, indentado e de fácil manutenção.
- Garantir que as funcionalidades implementadas correspondam aos requisitos definidos neste documento.

## 5. Escopo e decisões do projeto

Esta seção apresenta as decisões estabelecidas pela equipe para orientar o desenvolvimento da aplicação.

### 5.1 Organização dos setores

A aplicação será composta por três setores principais, representando diferentes áreas de um teatro clássico.

| Setor | Identificação | Organização | Quantidade |
|---|---|---|---:|
| **Plateia** | A1 até E12 | Cinco fileiras, identificadas de A a E, com doze assentos cada. | 60 |
| **Camarotes esquerdos** | CE1 até CE4 | Quatro camarotes, cada um contendo três assentos individualmente identificados. | 12 |
| **Camarotes direitos** | CD1 até CD4 | Quatro camarotes, cada um contendo três assentos individualmente identificados. | 12 |
| **Mezanino** | MA1 até MA12 e MB1 até MB12 | Duas fileiras, identificadas como MA e MB, com doze assentos cada. | 24 |
| **Total** | — | Três setores, incluindo oito camarotes. | **108** |

### 5.2 Identificação individual dos assentos

Cada assento deverá possuir um identificador único, permitindo sua identificação, seleção e atualização de estado.

A identificação seguirá os seguintes padrões:

- **Plateia:** A1 até A12, B1 até B12, C1 até C12, D1 até D12 e E1 até E12.
- **Camarotes esquerdos:** CE1-1, CE1-2, CE1-3 até CE4-1, CE4-2 e CE4-3.
- **Camarotes direitos:** CD1-1, CD1-2, CD1-3 até CD4-1, CD4-2 e CD4-3.
- **Mezanino:** MA1 até MA12 e MB1 até MB12.

Nos camarotes, o primeiro código identifica o compartimento e o número após o hífen identifica o assento dentro dele.

### 5.3 Estados dos assentos

Cada assento deverá apresentar um estado que indique sua disponibilidade.

| Estado | Descrição | Comportamento |
|---|---|---|
| **Disponível** | Assento livre para escolha. | Poderá ser selecionado pelo usuário. |
| **Selecionado** | Assento escolhido durante a utilização da aplicação. | Deverá apresentar diferenciação visual e integrar o resumo da seleção. |
| **Ocupado** | Assento indisponível para escolha. | Não poderá ser selecionado ou incluído na seleção do usuário. |

Os estados são diferenciados pela cor de cada assento. Uma legenda no resumo da reserva mostra as três cores, iguais às do mapa: verde para disponível, dourado para selecionado e vermelho para ocupado.

### 5.4 Funcionamento da seleção

O processo de seleção deverá seguir as seguintes regras:

1. Ao clicar em um assento disponível, ele deverá passar para o estado selecionado.
2. Ao clicar novamente em um assento selecionado, ele deverá voltar ao estado disponível.
3. Assentos ocupados não poderão ser selecionados.
4. A quantidade de assentos selecionados deverá ser atualizada automaticamente.
5. O resumo deverá acompanhar todas as alterações realizadas na seleção.
6. O botão de limpeza deverá remover todos os assentos selecionados de uma só vez.
7. Ao clicar em um assento ocupado, deverá aparecer a mensagem "O assento X está ocupado.".
8. Ao clicar no botão de limpeza sem assentos selecionados, deverá aparecer a mensagem "Nenhum assento selecionado.".
9. Ao clicar em "Confirmar reserva" com assentos selecionados, deverá aparecer a mensagem "RESERVA CONFIRMADA!", seguida dos assentos confirmados de cada setor em linhas separadas (por exemplo, "Assentos da plateia: A5, B5") e do valor total, os assentos confirmados passarão para o estado ocupado e a seleção será limpa.
10. Ao clicar em "Confirmar reserva" sem assentos selecionados, deverá aparecer a mensagem "Nenhum assento selecionado.".

### 5.5 Resumo da reserva

O resumo da reserva complementa o RF05 e o RF07 e apresenta, em campos separados:

| Campo | Conteúdo |
|---|---|
| **Assentos selecionados** | Os identificadores agrupados por setor, por exemplo: "Plateia: A5, B5, Mezanino: MA1". Sem seleção, mostra "Nenhum". |
| **Quantidade** | O número de assentos selecionados. |
| **Valor unitário** | R$ 15,00 por assento, igual para todos os setores. |
| **Valor total** | A quantidade multiplicada pelo valor unitário, no formato R$ 0,00. |

O valor é apenas simulado e não envolve pagamento.

Abaixo do resumo ficam o botão "Confirmar reserva", que finaliza a reserva simulada (regras 9 e 10 da seção 5.4), e o botão "Limpar seleção". A reserva confirmada não é salva: ao recarregar a página, o mapa volta aos dez assentos ocupados iniciais.

### 5.6 Limites do projeto

**Funcionalidades incluídas:**

- Representação visual do teatro e de seus setores.
- Identificação individual dos 108 assentos.
- Indicação dos estados disponíveis, selecionados e ocupados, com legenda.
- Seleção e desmarcação de assentos.
- Atualização automática da quantidade de assentos selecionados.
- Resumo dos assentos escolhidos.
- Cálculo do valor total da reserva simulada.
- Limpeza completa da seleção.
- Simulação do processo de reserva, com o botão "Confirmar reserva".

**Funcionalidades não incluídas:**

- Cadastro e autenticação de usuários.
- Banco de dados.
- Armazenamento permanente das reservas.
- Processamento de pagamentos.
- Confirmação de reservas reais.
- Integração com sistemas externos de venda de ingressos.

### 5.7 Aspectos que poderão evoluir durante o desenvolvimento

Algumas características visuais e de apresentação poderão ser ajustadas conforme a implementação e os testes da aplicação.

| Aspecto | Diretriz |
|---|---|
| **Distribuição visual dos setores** | Poderá receber ajustes para melhorar a representação do teatro e a organização da interface. |
| **Identidade visual** | Poderá ser refinada durante a estilização, mantendo a inspiração nos teatros clássicos. |
| **Assentos inicialmente ocupados** | Foram definidos dez assentos ocupados: CE2-2, A3, A4, B8, C6, D7, E10, MA5, MB9 e CD3-1. |
| **Responsividade** | A interface poderá receber ajustes para melhorar a visualização em diferentes tamanhos de tela. |

Esses ajustes não deverão alterar o escopo principal nem comprometer os requisitos funcionais estabelecidos.

## 6. Organização dos arquivos

O projeto deverá manter seus arquivos organizados, separando a aplicação dos documentos de planejamento.

Estrutura do repositório:

```text
Teatro_Aurora/
│
├── index.html
├── style.css
├── script.js
├── README.md
├── LICENSE
│
└── docs/
    ├── DRI.md
    ├── wireframe.png
    ├── wireframe-v1.png
    ├── planejamento-js.md
    └── relatorio-testes.md
```

Os arquivos da aplicação serão responsáveis pela estrutura HTML, estilização CSS e funcionalidades JavaScript. A pasta `docs/` reunirá os documentos utilizados para registrar e acompanhar o desenvolvimento.

## 7. Critérios gerais de validação

A aplicação deverá ser considerada funcional quando atender aos seguintes critérios:

- [x] Apresentar os três setores do teatro.
- [x] Exibir os 108 assentos com identificações individuais.
- [x] Diferenciar visualmente os estados dos assentos.
- [x] Permitir selecionar e desmarcar assentos disponíveis.
- [x] Impedir a seleção de assentos ocupados.
- [x] Atualizar corretamente o contador de assentos selecionados.
- [x] Apresentar o resumo atualizado da seleção.
- [x] Permitir limpar todos os assentos selecionados.
- [x] Manter a organização visual e estrutural da interface.
- [x] Confirmar a reserva simulada dos assentos selecionados.

A validação deverá ser realizada por meio de testes durante o desenvolvimento, com registro dos problemas encontrados e das correções realizadas.

Os critérios foram verificados no [relatório de testes](relatorio-testes.md), em 14/12/2026; a confirmação da reserva foi verificada no T19. Após a mudança do layout, a página passou a ter rolagem horizontal em janelas de 982 px e 1280 px (T16). O problema foi corrigido nos commits `96eb2b5` e `55a6fcd`, e o T16 voltou a ser aprovado.

## 8. Histórico de alterações

O histórico registra a evolução da documentação e as principais decisões incorporadas ao projeto.

| Data | Versão | Alteração | Motivo |
|---|---|---|---|
| 02/12/2026 | 1.0 | Criação da DRI, apresentação da proposta e definição inicial dos requisitos funcionais, técnicos e do escopo. | Estabelecer a base de planejamento da aplicação. |
| 04/12/2026 | 1.1 | Atualização da identificação do projeto, consolidação dos setores, definição inicial da quantidade e dos identificadores dos assentos e inclusão dos critérios gerais de validação. | Alinhar a DRI ao planejamento JavaScript e ao desenvolvimento inicial da aplicação. |
| 04/12/2026 | 1.2 | Correção da quantidade total de assentos de 92 para 108, com detalhamento dos três assentos de cada camarote e seus identificadores individuais. | Adequar a documentação à disposição apresentada no wireframe. |
| 14/12/2026 | 1.3 | Inclusão do resumo da reserva com valor unitário de R$ 15,00 e valor total (seção 5.5), das mensagens de assento ocupado e de seleção vazia, dos assentos inicialmente ocupados e da retirada da legenda; atualização da estrutura de arquivos e marcação dos critérios de validação. | Alinhar a DRI ao que foi implementado e testado na aplicação. |
| 14/12/2026 | 1.4 | Volta da legenda dos estados, com as mesmas cores do mapa (seção 5.3), inclusão do botão "Confirmar reserva" (seções 2, 5.4, 5.5, 5.6 e 7), atualização das cores dos estados após o novo visual dos assentos (seção 5.3), do formato da mensagem de confirmação (seção 5.4) e inclusão do wireframe v1 (seção 6). | A legenda foi recolocada pela equipe, e o botão de confirmar foi definido pela equipe (issue #6). |
