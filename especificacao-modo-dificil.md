# MODO DIFÍCIL — Especificação Técnica e Pedagógica

**Recurso visual para a disciplina de Interface Homem-Máquina**
Tema: Acessibilidade — promovendo inclusão e igualdade
Base normativa: eMAG 3.1 (Modelo de Acessibilidade em Governo Eletrônico) e WCAG 2.2
Formato: site/jogo educativo interativo, single-page, jogável no celular e projetável em sala

---

## 1. Conceito

Um site que **finge estar quebrado** para provar que a deficiência não está na pessoa — está na interface.

O jogador entra para cumprir uma tarefa banal (agendar uma consulta em um portal público fictício) e o site sabota ele de propósito, barreira por barreira. Cada barreira é a violação literal de uma recomendação numerada do eMAG. No fim vem a revelação: nada ali era bug. Tudo foi programado.

**Tagline:** *"Para 1 bilhão de pessoas, a web já vem no Modo Difícil."*

**Cenário narrativo:** portal fictício **"Portal do Cidadão — Agendamento de Consulta"**, deliberadamente parecido com um serviço público federal. A escolha não é decorativa: serviço público digital é o contexto em que a acessibilidade é *obrigação legal* (LBI 13.146/2015, Lei de Governo Digital 14.129/2021, Portaria SLTI nº 3/2007 que tornou o eMAG obrigatório no SISP), e é exatamente o contexto diagnosticado no artigo de Nunes et al. sobre os 80 serviços prioritários da EGD.

---

## 2. A jogada de mestre (quatro camadas)

**Camada 1 — A inversão do final.**
Depois de sofrer as fases, aparece a tela: *"Fora das áreas simuladas, esta página foi construída seguindo as recomendações do eMAG. Pressione Tab. Ligue seu leitor de tela."* O jogo **não afirma conformidade total** — afirmar isso sem validação manual completa e teste com usuário real seria cometer o mesmo erro que o jogo denuncia duas telas depois. O que travou o jogador foi uma **escolha de design**, e escolha de design tem autor.

**Camada 2 — O jogador vira o desenvolvedor.**
Fase final: a mesma tela quebrada, agora com correções para aplicar (alt, contraste, label, legenda, remover timeout, foco visível). Cada correção sobe uma barra de conformidade em tempo real até 100%, e cada uma exibe o número da recomendação eMAG que acabou de ser atendida. O jogador sai da posição de vítima e vai para a posição de quem causa ou resolve. Isso é IHC puro.

**Camada 3 — A auditoria (o diferencial acadêmico).**
Ao final, o jogo roda uma "validação automática" simulada e dá nota 8,0/10 para uma tela que ainda está quebrada. Aí revela: no diagnóstico de Nunes et al., os 80 serviços públicos prioritários tiraram em média **7,8 no AccessMonitor** e **nenhum atingiu nota 10**; média de **4,8 erros críticos** por serviço. O eMAG é explícito no capítulo 2.3: validador automático **não determina** se um sítio está acessível; é preciso validação manual e **teste com usuários reais**. Poucos órgãos fazem isso. Essa camada mata a ideia de que acessibilidade é "rodar um plugin".

**Camada 4 — A honestidade que quase ninguém coloca.**
Card final: *"Você sentiu a barreira por 40 segundos. Isso não é a experiência de ninguém."* Simulação de deficiência gera empatia rasa e às vezes pena; a pessoa com deficiência tem prática, estratégia e tecnologia assistiva que o jogador não tem. O jogo não mostra como é ter uma deficiência — mostra **como a interface decide quem entra**. Fecha com *"nada sobre nós sem nós"* (Gouveia et al., IHC 2024), citado nos dois artigos da base.

---

## 3. Objetivos de aprendizagem

Ao final, o jogador deve ser capaz de:

1. Diferenciar **acessibilidade** dos demais critérios de qualidade de uso em IHC (usabilidade, comunicabilidade, experiência do usuário).
2. Reconhecer as quatro situações de acesso descritas no eMAG 1.1: sem mouse, sem teclado, sem monitor, sem áudio.
3. Nomear pelo menos 6 recomendações do eMAG e identificar a violação correspondente em uma interface real.
4. Explicar os 4 princípios da WCAG 2.2 (Perceptível, Operável, Compreensível, Robusto) e os níveis A / AA / AAA.
5. Explicar por que validação automática é insuficiente e por que teste com usuário real é etapa obrigatória.
6. Entender que a responsabilidade é distribuída pela equipe inteira — não é "problema do designer".

---

## 4. Arquitetura de telas

```
[0] Abertura — "Agende sua consulta". Sem aviso de que é um jogo.
     |
[1] Fase 1 — Contraste
[2] Fase 2 — Sem mouse
[3] Fase 3 — Sem monitor (leitor de tela)
     └─ 3b. Desafio do texto alternativo (opcional, ver §6.3)
[4] Fase 4 — Sem áudio
[5] Fase 5 — Pressa e confusão (formulário hostil)
     |
[R] TELA DE REVELAÇÃO — "Nada disso era bug"
     |
[6] Fase 6 — Modo Construtor (corrigir a tela)
[7] Sala de Auditoria — validador automático x validação manual x usuário real
[8] Encerramento — "Nada sobre nós sem nós" + créditos + QR
```

Botão **"Sair do Modo Difícil"** persistente e sempre acessível em todas as telas: desliga a simulação imediatamente. É requisito ético e ao mesmo tempo demonstra o eMAG 2.5 (fornecer alternativa para modificar limite de tempo) e 2.7 (controle do usuário sobre alterações temporais).

---

## 5. Fases — barreira, eMAG violado e insight

### Fase 1 — Contraste
| | |
|---|---|
| **Tarefa** | Ler um código de protocolo e digitá-lo para continuar |
| **Sabotagem** | Texto cinza-claro sobre branco (razão ~1.8:1). Um aviso importante é sinalizado **apenas pela cor vermelha** |
| **eMAG violado** | **4.1** — contraste mínimo 4,5:1 entre primeiro plano e fundo; **4.2** — não usar apenas cor para diferenciar elementos |
| **WCAG** | 1.4.3 (AA), 1.4.1 (A) |
| **Insight de saída** | Contraste é o problema #1 da literatura. Dias et al. classificam como P1; Yan e Ramachandran encontraram violações em **94,8% de 479 apps Android**, sendo baixo contraste uma das causas principais. Atinge baixa visão, daltonismo, presbiopia — e você, tentando ler o celular no sol |
| **Micro-momento** | Botão "Simular daltonismo" que aplica um filtro SVG e mostra o aviso vermelho sumindo |

### Fase 2 — Sem mouse
| | |
|---|---|
| **Tarefa** | Chegar ao botão "Continuar" navegando pela página |
| **Sabotagem** | Cursor desabilitado (`pointer-events: none` na área da tarefa). Só Tab. Sem `:focus` visível. Ordem de tabulação embaralhada com `tabindex` arbitrário. Um menu enorme antes do conteúdo. Uma armadilha de foco (*keyboard trap*) num modal |
| **eMAG violado** | **2.1** — todas as funções via teclado, foco não pode ficar preso; **4.4** — elemento com foco visualmente evidente (borda mín. 2px); **1.4** — ordem lógica de leitura e tabulação; **1.5** — âncoras "ir para o conteúdo"; **1.9** — janelas modais que prendem o foco |
| **WCAG** | 2.1.1, 2.1.2, 2.4.7, 2.4.3, 2.4.1 |
| **Insight de saída** | Deficiência motora, tremor, amputação — mas também trackpad quebrado e usuário avançado. O eMAG exige que **o primeiro link da página seja "ir para o conteúdo"** |
| **Micro-momento** | Contador de "Tabs pressionados". Ao final: *"Você deu 34 Tabs. Com a âncora do eMAG 1.5, seriam 2."* |

### Fase 3 — Sem monitor
| | |
|---|---|
| **Tarefa** | Descobrir, só pelo áudio, qual dos links leva ao agendamento |
| **Sabotagem** | Tela apagada. A Web Speech API narra a página como um leitor de tela leria: *"link, clique aqui. link, saiba mais. link, clique aqui. imagem. imagem. imagem. botão."* Nenhum `alt`, todos os links genéricos, nenhuma hierarquia de cabeçalho, `<title>` vazio |
| **eMAG violado** | **3.6** — alternativa em texto para imagens; **3.5** — descrever links clara e sucintamente (o eMAG proíbe explicitamente "clique aqui", "saiba mais", "veja mais"); **1.2** e **1.3** — HTML semântico e hierarquia de cabeçalhos H1–H6; **3.3** — título descritivo da página |
| **WCAG** | 1.1.1, 2.4.4, 1.3.1, 2.4.2 |
| **Insight de saída** | É o pico emocional da apresentação. Peça para a turma fechar os olhos. Depois mostre a mesma página com semântica correta sendo lida — a diferença é brutal |
| **Micro-momento** | Botão "Ligar a semântica": a mesma narração, agora com H1/H2, links descritivos e alt. Mesmo conteúdo, outra experiência |

### Fase 3b — Desafio do Texto Alternativo *(a fase que ninguém espera)*
| | |
|---|---|
| **Tarefa** | O jogador **escreve** o alt de uma imagem |
| **Mecânica** | Ilustração em SVG desenhada para o exercício — praia cheia, guarda-sóis, banhistas, prédios e morros ao fundo. **Nenhuma descrição textual é fornecida antes**: o `aria-label` inicial apenas informa que descrever é a tarefa, e só depois da avaliação recebe a descrição de referência. Ao enviar, o jogo pontua contra 7 critérios derivados do modelo de Nardi (2021): Nível Principal Q1, Q2, Q4, Q5, Q6 e Detalhado Q7, Q8. A Q3 (sujeito conhecido) não se aplica e é declarada como tal. Checagem por palavras-chave, sem IA — roda offline |
| **eMAG** | **3.6**, com a observação de que descrição é subjetiva e depende do contexto |
| **Insight de saída** | Os números do estudo de Nunes et al. em **38 portais de notícias brasileiros**: alt presente em **73,7%** das fotos de pessoas, **91,4%** de lugares e apenas **53,3%** de situações sociais críticas. Mas quando existe, quase não diz nada: o Nível Principal é atendido em **33,3% / 23,6% / 35,9%**, e o Nível Detalhado em **16,7% / 12,5% / 15,1%**. Um portal descreveu uma premiação como apenas *"Fernanda Torres"* |
| **Bônus polêmico** | No mesmo estudo, IA sem instrução errou feio (descreveu textos gráficos da imagem em vez da pessoa em primeiro plano); com o prompt estruturado nas 12 perguntas, melhorou muito. Conclusão dos autores: IA como primeira versão + revisão humana, nunca IA sozinha |

### Fase 4 — Sem áudio
| | |
|---|---|
| **Tarefa** | Responder uma pergunta sobre o conteúdo de um vídeo institucional |
| **Sabotagem** | Vídeo/áudio sem legenda, sem transcrição, sem Libras, e com autoplay que não pode ser pausado |
| **eMAG violado** | **5.1** — alternativa e legendas para vídeo; **5.2** — transcrição para áudio; **5.3** — audiodescrição; **5.4** — controle de áudio (parar, pausar, silenciar) |
| **WCAG** | 1.2.1, 1.2.2, 1.2.3, 1.4.2 |
| **Insight de saída** | **Efeito calçada rebaixada:** a legenda nasceu para pessoas surdas e hoje é usada pela maioria dos jovens assistindo vídeo sem som no transporte público. Todo investimento em acessibilidade vaza para o público geral. No diagnóstico dos serviços públicos, **11 dos 21 órgãos** citaram VLibras ou atendimento em Libras — é a medida mais adotada, e ainda assim irregular |

### Fase 5 — Pressa e confusão
| | |
|---|---|
| **Tarefa** | Preencher o formulário de agendamento |
| **Sabotagem** | Cronômetro de 15s sem opção de estender; campos sem `<label>` associado; botão "Enviar" como imagem sem `alt`; erro genérico *"Erro 0x8007"* sem dizer qual campo; `select` que recarrega a página sozinho ao receber foco; jargão administrativo pesado; um pop-up não solicitado; um banner piscando |
| **eMAG violado** | **6.2** — associar etiquetas (label `for` / input `id`); **6.1** — alt em botões de imagem; **6.4** — não alterar contexto automaticamente; **6.3** — ordem lógica no formulário; **2.5** — permitir desligar/prolongar limite de tempo; **2.3** — sem atualização automática; **2.6** — sem intermitência de tela (risco de crise em epilepsia fotossensível); **1.9** — não abrir novas instâncias sem solicitação; **3.11** — leitura compreensível sem exigir mais que o ensino fundamental; **3.12** — explicar siglas na primeira ocorrência |
| **WCAG** | 1.3.1, 3.3.1, 3.2.2, 2.2.1, 2.3.1, 3.1.5 |
| **Insight de saída** | Aqui entra o **espectro de personas** (Microsoft): permanente (um braço), temporária (braço quebrado), situacional (segurando um bebê). Acessibilidade deixa de ser "para eles" e vira "para todos, uma hora ou outra". Deficiência cognitiva, idosos, ansiedade, e qualquer um com pressa |

### TELA DE REVELAÇÃO
Fundo escuro, tipografia grande, sem enfeite:

> **Nada disso era bug.**
> Cada barreira que você acabou de sentir viola uma recomendação numerada do eMAG, obrigatória em todo site do governo brasileiro desde a Portaria nº 3 de 2007.
> **Este site é 100% acessível. Sempre foi.** Pressione Tab. Ligue seu leitor de tela. Aumente a fonte em 200%.
> A barreira não estava em você. Estava em uma decisão que alguém tomou.

Lista das 5 fases com o número do eMAG violado em cada uma, aparecendo uma a uma.

### Fase 6 — Modo Construtor
| | |
|---|---|
| **Tarefa** | Corrigir a tela quebrada |
| **Mecânica** | Painel lateral com 8 correções aplicáveis por clique/Enter. Cada uma altera a tela **em tempo real** e sobe a barra "Conformidade eMAG" (0% → 100%). Ao aplicar, aparece o número da recomendação atendida e o snippet de código antes/depois |
| **Correções** | 1. Ajustar contraste para 4,5:1 (**4.1**) · 2. Adicionar rótulo textual ao aviso vermelho (**4.2**) · 3. Adicionar `alt` às imagens (**3.6**) · 4. Reescrever links "clique aqui" (**3.5**) · 5. Associar `label` aos campos (**6.2**) · 6. Restaurar foco visível de 2px (**4.4**) · 7. Adicionar legenda ao vídeo (**5.1**) · 8. Remover o limite de tempo (**2.5**) |
| **Insight de saída** | Acessibilidade custa pouco quando é feita no início e caro quando é remendo. Garcia et al. propõem justamente antecipar isso para dentro do ciclo de desenvolvimento (acTDD, AATK, testes locais na base da pirâmide de testes) em vez de deixar para a fase final de testes |

### Sala de Auditoria
| | |
|---|---|
| **Mecânica** | O jogo "roda um validador automático" em uma tela ainda com problemas e devolve **nota 8,0/10, 4 erros críticos**. Pergunta ao jogador: *"Esse site está acessível?"* Qualquer resposta leva ao mesmo lugar |
| **Revelação** | O eMAG, capítulo 2.3, define 5 passos: validar código → verificar fluxo de leitura → **validação automática** → **validação manual** → **teste com usuários reais**. E é explícito: *validadores automáticos por si só não determinam se um sítio está acessível* — a máquina vê se o `alt` existe, só uma pessoa vê se ele **descreve** a imagem |
| **Dado de impacto** | Nos 80 serviços públicos prioritários: média **7,8** no AccessMonitor, **nenhum** com nota 10, média de **4,8 erros críticos**. Vários órgãos **terceirizam** a responsabilidade pela acessibilidade; a maioria **não tem treinamento específico**; e teste com pessoa com deficiência é raríssimo |
| **Fechamento** | O paradoxo do artigo de Garcia et al.: perguntados de quem é a responsabilidade, desenvolvedores dizem que é do designer, designers apontam para o Design System, e um entrevistado relatou que em todas as empresas onde trabalhou a acessibilidade foi tratada apenas como estratégia comercial. Ninguém assume |

### Encerramento

> Você sentiu a barreira por 40 segundos. **Isso não é a experiência de ninguém.**
> Quem usa a web sem enxergar tem prática, estratégia e tecnologia assistiva que você não tem. Este jogo não mostra como é ter uma deficiência.
> Mostra **como a interface decide quem entra**.
>
> **Nada sobre nós sem nós.**

Tela de créditos com: os 4 princípios da WCAG 2.2, link para o eMAG e para o Guia WCAG, referências dos três artigos do IHC 2025, e QR code para a turma jogar no celular.

---

## 6. Requisitos

### 6.1 Requisitos funcionais
| ID | Requisito |
|---|---|
| RF01 | Navegação linear entre fases, com progresso visível (1 de 6) |
| RF02 | Botão "Sair do Modo Difícil" disponível em todas as telas, acessível por teclado |
| RF03 | Cada fase exibe, ao ser concluída, um card de insight com o número da recomendação eMAG violada |
| RF04 | Fase 3 usa `SpeechSynthesis` nativa em pt-BR, com botão de parar narração |
| RF05 | Fase 3b avalia texto livre contra as questões Q1–Q6 de Nardi por heurística local |
| RF06 | Fase 6 aplica correções em tempo real e recalcula a barra de conformidade |
| RF07 | Sala de Auditoria simula relatório de validador automático |
| RF08 | Modo Apresentador: navegação por setas ← →, sem precisar completar as tarefas (para a sala de aula) |
| RF09 | Tela final com QR code gerado para a URL pública |
| RF10 | Estado do jogo mantido em memória (sem `localStorage`, sem backend) |

### 6.2 Requisitos não funcionais
| ID | Requisito |
|---|---|
| RNF01 | Fora das áreas simuladas, a aplicação segue as recomendações do eMAG e deve passar em Lighthouse, WAVE e validador do W3C. **A aplicação não exibe selo nem afirma conformidade total** — isso exigiria validação manual completa e teste com usuários reais |
| RNF02 | Toda barreira simulada é escopada a um contêiner `data-modo-dificil`, nunca ao documento inteiro |
| RNF03 | Navegável 100% por teclado fora das áreas de simulação, com foco visível de 2px |
| RNF04 | Responsivo; legível e funcional com zoom de 200% (eMAG 4.3) |
| RNF05 | Funciona offline após o primeiro carregamento (wi-fi de sala de aula cai) |
| RNF06 | Sem dependência de servidor, banco ou autenticação |
| RNF07 | `lang="pt-BR"` declarado, `<title>` descritivo por tela, hierarquia H1–H3 correta |
| RNF08 | Aviso de gatilho antes de qualquer efeito visual com movimento; respeitar `prefers-reduced-motion` |
| RNF09 | Carregamento total abaixo de 2s em 4G |

### 6.3 Regras éticas do projeto
1. Nenhuma fase pode prender o jogador: **saída sempre disponível**.
2. Nenhuma fase pode induzir crise: sem estroboscopia real, sem som alto sem aviso, sem flashes acima de 3Hz.
3. O jogo **não** afirma simular a experiência de uma pessoa com deficiência — afirma expor a decisão de design. Essa distinção precisa estar escrita na tela, não só na fala.
4. Nenhuma pessoa com deficiência é retratada como vítima ou objeto de pena em texto ou imagem.

---

## 7. Stack e execução

- **React 18 + Vite + Tailwind**, single-page, sem backend.
- Fase 3: `window.speechSynthesis` nativa, zero dependência.
- QR code: geração local (`qrcode.react`) ou imagem estática pré-gerada.
- Deploy: **Vercel** ou **GitHub Pages** + cópia rodando local (`npm run preview`) como plano B.
- Repositório no GitHub com README explicando o mapeamento fase → eMAG (serve como entregável escrito).

**Estrutura sugerida**
```
src/
  App.jsx
  data/
    fases.js          → conteúdo, barreiras, eMAG, insights
    correcoes.js      → itens do Modo Construtor
    nardi.js          → Q1-Q12 e heurística de avaliação do alt
  fases/
    Contraste.jsx  SemMouse.jsx  SemMonitor.jsx
    AltText.jsx    SemAudio.jsx  Pressa.jsx
    Revelacao.jsx  Construtor.jsx  Auditoria.jsx  Final.jsx
  componentes/
    CardInsight.jsx  BarraConformidade.jsx  BotaoSair.jsx
```

**Cronograma de fim de semana (3 pessoas)**
| Bloco | Entrega |
|---|---|
| Sáb manhã | Esqueleto, navegação, design system, Fase 1 |
| Sáb tarde | Fases 2 e 3 (a mais cara — testar a Speech API cedo) |
| Sáb noite | Fases 4 e 5 |
| Dom manhã | Revelação + Modo Construtor |
| Dom tarde | Sala de Auditoria + Encerramento + Lighthouse 100 |
| Dom noite | Deploy, QR, ensaio cronometrado, plano B offline |

---

## 8. Roteiro de apresentação (12 min)

| Tempo | O quê | Quem |
|---|---|---|
| 0–1 | Abertura sem contexto: "vamos agendar uma consulta" e já projeta a Fase 1. Ninguém sabe que é uma apresentação sobre acessibilidade ainda | P1 |
| 1–4 | Fases 1, 2 e 3 ao vivo, chamando um voluntário da turma. Na Fase 3, pedir que a turma feche os olhos | P1 |
| 4–6 | **A revelação.** Conceitos: acessibilidade como critério de qualidade em IHC, desenho universal, modelo social da deficiência, W3C/WAI, WCAG 2.2 (4 princípios, 13 diretrizes, 87 critérios, níveis A/AA/AAA) e eMAG como especialização brasileira obrigatória | P2 |
| 6–9 | Fases 4 e 5 em ritmo rápido + espectro de personas + efeito calçada rebaixada + os números do alt text nos 38 portais de notícias | P2 |
| 9–11 | Modo Construtor ao vivo: corrigir a tela e subir a barra até 100%. Depois a Sala de Auditoria com os dados dos 80 serviços públicos | P3 |
| 11–12 | "Nada sobre nós sem nós" + QR code para a turma jogar no celular | P3 |

**Plano B:** se o projetor ou a rede falhar, o mesmo roteiro roda a partir do notebook local em modo apresentador com setas.

---

## 9. Critérios de aceite

- [ ] As 6 fases + revelação + auditoria + encerramento funcionam de ponta a ponta sem erro de console
- [ ] Lighthouse, WAVE e validador HTML do W3C executados e erros corrigidos
- [ ] Nenhuma afirmação de conformidade total em qualquer tela
- [ ] Navegação completa por teclado com foco visível em toda a aplicação real
- [ ] Cada fase exibe o número da recomendação eMAG correspondente
- [ ] Barra de conformidade chega exatamente a 100% com as 8 correções
- [ ] Botão "Sair do Modo Difícil" funciona em todas as telas
- [ ] Jogável no celular em retrato
- [ ] Apresentação ensaiada dentro de 12 minutos
- [ ] Versão offline testada

---

## 10. Riscos

| Risco | Mitigação |
|---|---|
| Web Speech API sem voz pt-BR no navegador da sala | Fallback com áudio pré-gravado (arquivo `.mp3` com a leitura robótica) |
| Simulação de barreira "vazar" e travar o site de verdade | Escopar tudo em contêiner isolado; testar a saída de emergência primeiro |
| Fase 3 assustar ou incomodar alguém da turma | Aviso antes, duração curta, saída visível |
| Apresentação estourar o tempo | Fases 4 e 5 são cortáveis; o núcleo é 1, 2, 3, revelação e construtor |
| Wi-fi cair | Cópia local + build offline |

---

## 10-A. Cena "Ferramentas e recursos"

Cena obrigatória entre a Sala de Auditoria e o encerramento. Separa duas famílias que o público confunde: o que **avalia** a página e o que **permite** o acesso.

### Ferramentas de avaliação
| Ferramenta | Origem | Função |
|---|---|---|
| **ASES** | Governo Federal | Avaliador e Simulador de Acessibilidade em Sítios, alinhado ao eMAG. Referência oficial brasileira |
| **AccessMonitor** | Governo de Portugal | Nota de 0 a 10 e erros críticos. Foi a mais citada pelos órgãos federais brasileiros |
| **WAVE** | WebAIM | Marca os erros sobre a própria página. Tende a ser o mais rigoroso |
| **Lighthouse** | Google / Chrome DevTools | Auditoria embutida no navegador |
| **axe DevTools** | Deque | Baixa taxa de falso positivo, usada por times de desenvolvimento |
| **Colour Contrast Analyser** | TPGi | Mede razão de contraste e informa se passa em AA ou AAA |
| **Validador do W3C** | W3C | HTML e CSS. Primeiro passo do eMAG: sem código válido, o resto é imprevisível |
| **Accessibility Scanner / ATF** | Google / Android | Rótulo, contraste e área de toque em apps móveis |
| **AATK** | ICMC/USP | Kit aberto de testes locais automatizados para Android |

**Limite comum:** verificam se o atributo existe, não se ele faz sentido. Nenhuma detecta um `alt` que diz só "Fernanda Torres".

### Recursos de acessibilidade para o usuário
| Recurso | Para quem | Observação |
|---|---|---|
| **Leitores de tela** | Cegueira, baixa visão | NVDA e DOSVOX (Windows), VoiceOver (macOS/iOS), TalkBack (Android), Orca (Linux), JAWS |
| **Audiodescrição** | Deficiência visual | Narra o visual que não está nos diálogos, nas pausas. eMAG 5.3 |
| **Legenda** | Surdez | Transcreve a fala sincronizada. Não substitui transcrição nem Libras. eMAG 5.1 |
| **Transcrição descritiva** | Surdez, sem áudio | Texto completo do conteúdo sonoro, fora do player. eMAG 5.2 |
| **Libras / VLibras** | Surdez | Suíte livre do Governo Federal. Recurso mais adotado nos serviços federais |
| **Ampliadores de tela** | Baixa visão | Dependem de zoom de 200% sem quebra. eMAG 4.3 |
| **Teclado, acionadores, controle por voz** | Deficiência motora | Só funcionam se tudo estiver disponível via teclado. eMAG 2.1 |
| **Linha braille** | Surdocegueira | No Android, BrailleBack opera junto com o TalkBack |
| **Barra de acessibilidade** | Todos | Atalhos do capítulo 4 do eMAG: conteúdo [1], menu [2], busca [3], alto contraste |

### Declaração de auditoria do próprio trabalho
O que foi usado: validador HTML do W3C, Lighthouse, WAVE, Colour Contrast Analyser e navegação manual completa por teclado.
O que **não** foi feito: teste com usuários reais. É a etapa que o eMAG considera essencial e que este trabalho não cumpriu. Dizer isso em voz alta na apresentação vale mais que qualquer selo — e é a ponte direta para o "nada sobre nós sem nós".

---

## 11. Referências

- BRASIL. **eMAG — Modelo de Acessibilidade em Governo Eletrônico**, versão 3.1, abr. 2014. Disponível em: https://emag.governoeletronico.gov.br/
- W3C. **WCAG 2.2** — https://www.w3.org/TR/WCAG22/ · **Guia WCAG** — https://guia-wcag.com/
- BRASIL. **Lei nº 13.146/2015** — Lei Brasileira de Inclusão da Pessoa com Deficiência.
- BRASIL. **Portaria SLTI nº 3, de 7 de maio de 2007** — institucionaliza o eMAG no SISP.
- GARCIA, A. C.; FORTES, R. P. M.; RODRIGUES, K. R. H. **Transferindo responsabilidades: um relato de como é possível capacitar desenvolvedores para tornar os aplicativos Android mais acessíveis.** IHC 2025.
- NUNES, E. H. C.; CASTRO, K. V. G.; LIMA, V. S.; MORAIS, A. J. A.; MONTEIRO, I. T. **Uma imagem não vale nada sem palavras: estudo sobre o uso do texto alternativo em portais de notícias brasileiros.** IHC 2025.
- NUNES, E. H. C.; PACHECO, S. T.; SOUZA, M. C.; MONTEIRO, I. T. **Diagnóstico da acessibilidade digital em serviços públicos prioritários usando a Lei de Acesso à Informação.** IHC 2025.
- NARDI, C. C. S. **Diretrizes para produção de alternativas ao conteúdo visual em mídias sociais online sob a perspectiva de pessoas com deficiência visual.** Tese, UNIRIO, 2021.
- ABNT NBR 17060:2022 e ABNT NBR 17225:2025.
- FREITAS, M. **Interface Homem-Máquina — Parte II, Semana 1: Introdução à Acessibilidade na Web.** Material da disciplina.

---

## 12. Perguntas em aberto

1. Vale incluir uma **barra de acessibilidade** no próprio jogo (ir para conteúdo [1], ir para menu [2], alto contraste), como o eMAG padroniza no capítulo 4? Seria coerência total — o jogo praticando o que prega.
2. O placar final deve ser **pontuação** (gamificado) ou **relatório de conformidade** (institucional)?
3. Cabe uma fase sobre **CAPTCHA** — hoje uma das barreiras mais comentadas — ou fica fora do escopo do eMAG e alonga demais?
4. Vocês têm acesso a alguma pessoa com deficiência disposta a testar o protótipo antes da apresentação? Um vídeo de 30 segundos com o feedback real dela seria o slide mais forte da turma inteira, e responde exatamente ao "nada sobre nós sem nós".
5. O trabalho pede grupo de 2 a 3: como dividir? Sugestão — P1 front/fases 1-3, P2 conteúdo e fases 4-5, P3 construtor/auditoria e deploy.
