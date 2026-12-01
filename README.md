# Modo Difícil

**Um portal público que sabota você de propósito, para provar que a barreira não está na pessoa.**

Recurso didático interativo para a disciplina de **Interface Homem-Máquina**.
Tema: acessibilidade digital, com base no **eMAG 3.1** e na **WCAG 2.2**.

> *"Para 1 bilhão de pessoas, a web já vem no Modo Difícil."*

O jogador entra para cumprir uma tarefa banal — agendar uma consulta num portal público
fictício — e o site o sabota, barreira por barreira. Cada barreira é a violação literal de
uma recomendação numerada do eMAG. No fim vem a virada: nada ali era bug, tudo foi programado.

---

## Versão para apresentação (`v2/`)

`v2/index.html` é uma versão enxuta, feita para apresentar em congresso. São 6 barreiras
(contraste e cor, só teclado, leitor de tela e HTML semântico, imagem sem descrição,
vídeo sem legenda e formulário com pressa), cada uma no mesmo modelo: **o que você vai
fazer**, **o que esta tela simula** e a simulação logo abaixo, com a chave *Com barreira /
Corrigida*. O botão **Ver o que deu errado** (ou a tecla <kbd>E</kbd>) abre um modal com a
frase principal da tela, os erros, quem é afetado e como corrigir. Para abrir direto numa
tela, use `v2/#cena-3`. A versão completa continua no `index.html` da raiz.

---

## Como executar

**Publicado:** basta abrir o endereço do GitHub Pages. Não há build, servidor, banco nem dependências.

**Local:** abra o `index.html` no navegador. Funciona como arquivo (`file://`), com duas
ressalvas: o QR code apontará para um caminho local, e o cache offline não é ativado
(service workers exigem HTTPS). Para testar tudo, sirva a pasta:

```bash
python -m http.server 8000     # e acesse http://localhost:8000
```

---

## Publicar no GitHub Pages

```bash
git init
git add .
git commit -m "Modo Difícil: recurso didático sobre acessibilidade"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/SEU-REPOSITORIO.git
git push -u origin main
```

Depois, no repositório: **Settings → Pages → Source: Deploy from a branch → Branch: `main` / `root`**.

O endereço sai como `https://SEU-USUARIO.github.io/SEU-REPOSITORIO/`. O QR code da tela final
lê esse endereço da própria página em tempo de execução — não é preciso configurar nada.

---

## Arquivos

| Arquivo | Papel |
|---|---|
| `index.html` | A aplicação inteira: HTML, CSS e JavaScript num único arquivo, sem dependências |
| `sw.js` | Service worker; guarda a página para a apresentação sobreviver à queda do wi-fi |
| `especificacao-modo-dificil.md` | Especificação técnica e pedagógica, com fundamentação e referências |
| `.nojekyll` | Desliga o processamento Jekyll do GitHub Pages |

A única requisição externa é a das fontes do Google Fonts, e a página tem pilha de fontes
alternativas caso ela falhe.

---

## Mapeamento: fase → recomendação violada

| # | Fase | Barreira simulada | eMAG violado | WCAG 2.2 |
|---|---|---|---|---|
| 1 | **Contraste** | Código em cinza `#C9C9C4` sobre `#F4F4EF` (razão real **1,5:1**); aviso sinalizado só pela cor vermelha | 4.1, 4.2 | 1.4.3 (AA), 1.4.1 (A) |
| 2 | **Sem mouse** | `pointer-events` desligado, foco invisível, `tabindex` embaralhado, menu de 12 itens antes do conteúdo, armadilha de teclado num modal | 1.4, 1.5, 1.9, 2.1, 4.4 | 2.1.1, 2.1.2, 2.4.3, 2.4.7 |
| 3 | **Sem monitor** | Tela apagada; a página é narrada como um leitor de tela a leria: links "clique aqui", imagens sem alternativa, sem hierarquia de cabeçalhos | 1.2, 1.3, 3.3, 3.5, 3.6 | 1.1.1, 1.3.1, 2.4.2, 2.4.4 |
| 4 | **Texto alternativo** | Inversão: o jogador escreve o `alt` de uma ilustração e é avaliado contra o modelo de Nardi (2021) | 3.6 | 1.1.1 (A) |
| 5 | **Sem áudio** | Vídeo sem legenda, sem transcrição, sem audiodescrição e sem controle | 5.1, 5.2, 5.3, 5.4 | 1.2.1, 1.2.2, 1.2.3, 1.4.2 |
| 6 | **Pressa e confusão** | Cronômetro de 15s inegociável; `label` sem `for`; erro genérico "Erro 0x8007"; `select` que recarrega a página sozinho; pop-up insistente; aviso pulsante; jargão administrativo | 1.9, 2.5, 2.6, 3.11, 3.12, 6.1–6.4 | 1.3.1, 2.2.1, 2.3.1, 3.1.5, 3.2.2, 3.3.1 |

Depois da **tela de revelação**, o jogador vira quem desenvolve: no **Modo Construtor** aplica
oito correções que sobem a barra de conformidade de 0% a 100%, cada uma exibindo o número da
recomendação atendida. Em seguida, a **Sala de Auditoria** roda um "validador automático" que
dá nota 8,0/10 para uma tela ainda quebrada — e revela por que isso não significa nada.

---

## Fundamentação dos números citados

Todos os dados exibidos vêm dos artigos da base e são atribuídos na própria tela:

- **94,8%** de 479 apps Android com violações de acessibilidade — Yan e Ramachandran (2019), citados em Garcia et al.
- **73,7% / 91,4% / 53,3%** de presença de `alt` em fotos de pessoas, lugares e situações sociais em 38 portais de notícias brasileiros; e a queda para **33,3% / 23,6% / 35,9%** quando se exige o Nível Principal de descrição — Nunes, Castro, Lima, Morais e Monteiro (IHC 2025).
- **Nota média 7,8** no AccessMonitor, **nenhum** serviço com nota 10 e média de **4,8 erros críticos** nos 80 serviços públicos digitais prioritários da EGD — Nunes, Pacheco, Souza e Monteiro (IHC 2025), via Lei de Acesso à Informação.
- **11 de 21 órgãos** citaram VLibras ou atendimento em Libras como medida de acessibilidade — mesmo estudo.

---

## Decisões de projeto que valem defender na apresentação

**A página pratica o que cobra.** Fora das áreas marcadas como *simulação*, a aplicação segue
as recomendações do eMAG: navegação completa por teclado com foco visível de 3px, primeiro link
levando ao conteúdo, `lang="pt-BR"`, título descritivo trocado a cada cena, hierarquia de
cabeçalhos sem saltos, rótulos associados, tabelas com `th` e `caption`, região `aria-live` para
anúncios e barra de acessibilidade com os atalhos do capítulo 4 do eMAG.

**Nenhuma tela afirma conformidade total.** Afirmar isso sem validação manual completa e teste
com usuários reais seria cometer exatamente o erro que o jogo denuncia duas telas depois.

**A saída está sempre disponível.** O botão *Sair do Modo Difícil* desliga todas as barreiras
simuladas de uma vez e é reversível — dá para religar a simulação e repetir a demonstração,
o que também serve de prova ao vivo de que as barreiras eram uma escolha, não um defeito.

**Nada com movimento começa sem aviso.** A Etapa 6 exibe um aviso de gatilho antes de qualquer
animação, com opção de pular a simulação. Não há estroboscopia: o eMAG 2.6 proíbe intermitência
de tela pelo risco de crise em epilepsia fotossensível, e o aviso pulsa em ciclo lento de 2
segundos. Com `prefers-reduced-motion` ativo no sistema, ele nem pulsa.

**O jogo não afirma simular a experiência de uma pessoa com deficiência.** Está escrito na tela
final: quem usa a web sem enxergar tem prática, estratégia e tecnologia assistiva que o jogador
não tem. O que o recurso mostra é *como a interface decide quem entra*.

**O QR code é gerado na própria página**, por um codificador escrito para este projeto
(modo byte, correção de erro nível L, versões 1 a 10) — sem biblioteca externa e sem serviço de
terceiros, para funcionar offline. A implementação foi conferida módulo a módulo contra a
`python-qrcode` e contra a fórmula de penalidade da ISO/IEC 18004, e os símbolos gerados foram
decodificados de volta com um leitor real.

---

## Atalhos

**Barra de acessibilidade** (capítulo 4 do eMAG) — combine com <kbd>Alt</kbd> no Chrome e Edge,
<kbd>Alt</kbd>+<kbd>Shift</kbd> no Firefox, <kbd>Control</kbd>+<kbd>Option</kbd> no macOS:

| Tecla | Ação |
|---|---|
| `1` | Ir para o conteúdo |
| `2` | Ir para a barra de acessibilidade |
| `4` | Ir para os controles de navegação |

O atalho `3`, que o eMAG reserva para a busca, não foi atribuído: esta página não tem campo de
busca, e um atalho que não leva a lugar nenhum é pior que atalho nenhum.

**Modo apresentador**, para a sala de aula:

| Tecla | Ação |
|---|---|
| <kbd>→</kbd> / <kbd>←</kbd> | Avança e volta cenas, sem precisar cumprir as tarefas |
| <kbd>R</kbd> | Revela o card de explicação da cena atual |
| <kbd>?</kbd> | Mostra e esconde a ajuda |
| <kbd>Esc</kbd> | Fecha as janelas da simulação, inclusive a armadilha de teclado |

---

## Declaração de auditoria

**O que foi verificado:** razão de contraste de todos os pares de cores da interface real
(o menor é 3,68:1 numa borda, acima do mínimo de 3:1 para elementos não textuais; todo texto
fica acima de 5,5:1); estrutura HTML, unicidade de identificadores e integridade das referências
`aria-*`; hierarquia de cabeçalhos; navegação manual completa por teclado; e um percurso
automatizado das doze cenas de ponta a ponta, sem erro de console.

**O que não foi feito: teste com usuários reais.** É a etapa que o eMAG considera essencial no
capítulo 2.3 e que este trabalho, por limitação de prazo e alcance, não cumpriu. Dizer isso em
voz alta na apresentação vale mais que qualquer selo — e é a ponte direta para o
*"nada sobre nós sem nós"*.

---

## Referências

- BRASIL. **eMAG — Modelo de Acessibilidade em Governo Eletrônico**, versão 3.1, abr. 2014. <https://emag.governoeletronico.gov.br/>
- W3C. **Web Content Accessibility Guidelines (WCAG) 2.2**, 2023. <https://www.w3.org/TR/WCAG22/>
- BRASIL. **Lei nº 13.146/2015** — Lei Brasileira de Inclusão da Pessoa com Deficiência.
- BRASIL. **Portaria SLTI nº 3, de 7 de maio de 2007** — institucionaliza o eMAG no âmbito do SISP.
- GARCIA, A. C.; FORTES, R. P. M.; RODRIGUES, K. R. H. **Transferindo responsabilidades: um relato de como é possível capacitar desenvolvedores para tornar os aplicativos Android mais acessíveis.** IHC 2025.
- NUNES, E. H. C.; CASTRO, K. V. G.; LIMA, V. S.; MORAIS, A. J. A.; MONTEIRO, I. T. **Uma imagem não vale nada sem palavras: estudo sobre o uso do texto alternativo em portais de notícias brasileiros.** IHC 2025.
- NUNES, E. H. C.; PACHECO, S. T.; SOUZA, M. C.; MONTEIRO, I. T. **Diagnóstico da acessibilidade digital em serviços públicos prioritários usando a Lei de Acesso à Informação.** IHC 2025.
- NARDI, C. C. S. **Diretrizes para produção de alternativas ao conteúdo visual em mídias sociais online sob a perspectiva de pessoas com deficiência visual.** Tese, UNIRIO, 2021.
- GOUVEIA, Y. et al. **Nothing about us without us.** IHC 2024.
- ABNT NBR 17060:2022 e ABNT NBR 17225:2025.
