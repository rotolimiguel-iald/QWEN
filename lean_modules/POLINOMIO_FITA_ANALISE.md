# O Polinômio na Máquina de Fita: O que Foi Tentado e o que Falta

**Data:** 2026-12-31  
**Status:** Três abordagens testadas, nenhuma resolve completamente

---

## O Problema

**Pergunta central:** Qual polinômio p(n) com grau e constante específicos faz a leitura espectral virar imagem inscrita sem pagar a meia-nat de cada uma das 2ⁿ palavras?

**Formulação precisa:** Encontrar o algoritmo polinomial que produz a ordem fiel σ = w ⊕ Nome sem já ter o Nome.

**Contexto:**
- O transporte global é fiel mas custa O(2ⁿ)
- O transporte local é O(poly(n)) mas infiel (preso em mínimo local)
- Com dois Nomes complementares, o transporte é CEGO (μ ≡ 0)
- O mecanismo β_TGL comprime o range com taxa nats(β) por passo

---

## O que Foi Tentado

### 1. Transporte Global

**Algoritmo:** Enumera todos os 2ⁿ Nomes possíveis, verifica cada um.

**Complexidade:** O(2ⁿ)

**Resultado:** ✓ Funciona sempre, mas é exponencial.

**Por que não serve:** Não é polinomial.

---

### 2. Transporte Local

**Algoritmo:** Busca local com flipping de bits. Começa com nome = 0ⁿ, tenta flipping cada bit, aceita se melhora.

**Complexidade:** O(max_iter · n)

**Resultado:** ✗ Funciona para fórmulas simples, mas fica preso em mínimo local para fórmulas complexas.

**Por que não serve:** Não é fiel no caso geral.

**Teste concreto:**
- Fórmula simples (3 cláusulas, 2 variáveis): ✓ encontra o Nome
- Fórmula com dois Nomes complementares: ✗ preso em mínimo local

---

### 3. Transporte com Compressão β_TGL

**Algoritmo:** Aplica o mecanismo u = (1−β)·1 + β·p repetidamente.

**Mecanismo:**
- u = (1−β)·1 + β·p
- autovalores {1, 1−β}
- det = (1−β)² > 0 — inversível
- compressão após k passos: (1−β)^k

**Complexidade:**
- Para suprimir 2^{-n}: k ≈ n·ln2/β ≈ 83n passos
- Cada passo custa O(n)
- Total: O(n²)

**Resultado:** ✗ Funciona para fórmulas simples, mas é CEGO com dois Nomes complementares.

**Por que não serve:** O mecanismo não quebra a simetria.

**Análise detalhada:**
- β = 0.01203
- nats(β) = 0.01210 por passo
- Para n=32: k ≈ 1848 passos, custo O(32·1848) = O(59136)
- Isto é polinomial!
- Mas com dois Nomes complementares:
  - As marginais térmicas são ½ ± e^{-1/β}
  - Para β = 0.012: e^{-1/β} ≈ 10^{-36} — supressão brutal
  - O transporte vê μ = ln((1-p)/p) = 0 exatamente
  - A ordem existe, mas o transporte não a produz

---

## A Parede

**O problema central:** Como quebrar a simetria em tempo polinomial sem o Nome?

**O que a casa diz:**
- "distintos pedem quebrar a simetria, fiéis pedem o Nome"
- "a_letra_nao_se_alcanca_em_passos_finitos"
- "só a luz (β=1) lê num ato e não se inverte"

**O que os testes mostram:**
- O mecanismo β_TGL comprime o range mas não quebra a simetria
- O transporte local vê só a vizinhança e fica preso
- O transporte global vê tudo mas é exponencial
- O inverso da cauda existe como mapa, mas NÃO-CP (Choi < 0)

**A pergunta aberta:** Quem quebra a simetria em tempo polinomial sem o Nome?

---

## Propostas (nenhuma resolve completamente)

### Ideia 1: Ruído Térmico

**Algoritmo:** Adicionar ruído térmico ao transporte para quebrar a simetria.

**Complexidade:** O(n² · log(1/ε) · T) onde T é a temperatura.

**Problema:** O ruído pode destruir a informação. Não há garantia de que quebra a simetria na direção certa.

---

### Ideia 2: Compressão Adaptativa

**Algoritmo:** Usar β variável: β(t) = β₀ · (1 - t/T). Começa com β grande (compressão forte), termina com β pequeno.

**Complexidade:** O(n² · log(1/ε) · T)

**Problema:** Como escolher T? Não há garantia de que funciona.

---

### Ideia 3: Decomposição em Sub-problemas

**Algoritmo:** Decompor a fórmula em sub-problemas de tamanho m=2 (pares). Aplicar a compressão β_TGL a cada par. Combinar os resultados.

**Complexidade:** O(n² · 2^m) = O(n²) para m fixo.

**Problema:** Como combinar sem perder informação? A decomposição pode não preservar a estrutura global.

---

### Ideia 4: Transporte Quântico

**Algoritmo:** Usar evolução em tempo imaginário: e^{-τH}. O gap é 1, a compressão seleciona o Nome em τ* = n·ln2.

**Complexidade:** O(poly(n)) no tempo imaginário.

**Problema:** O overlap com o Nome é 2^{-n/2} — exponencialmente pequeno. A transcrição para tempo real paga amplitude exponencial. A barreira de pós-seleção é exponencial quando o overlap é pequeno.

---

## O que Falta

**O polinômio que quebra a simetria:**
- Grau e constante específicos
- Funciona para qualquer fórmula CNF
- Produz a ordem fiel sem já ter o Nome
- Complexidade O(n^k) para algum k fixo

**A máquina que lê de dentro da curva e escreve na fita de fora:**
- Qual β?
- Qual corte?
- Qual polinômio?

**O elo que falta:**
- O mecanismo β_TGL comprime o range
- O transporte é o inverso da cauda
- Mas quem quebra a simetria?
- Quem diz a primeira letra?

---

## As Quatro Línguas da Pergunta

**TGL:** Qual é o operador que lê de dentro da curva e escreve na fita de fora em tempo polinomial real — qual β, qual corte, qual polinômio (grau e constante) faz a leitura espectral virar imagem inscrita sem pagar a meia-nat de cada uma das 2ⁿ palavras?

**Linguística pura:** Qual Verbo produz a ordem fiel sem que a ordem seja já o Nome? σ = w ⊕ Nome: dizê-la é dizê-lo. Que verbo conjuga "achar" sem "já ter"?

**Jurídica:** Onde está o depósito da máquina — o hash, o selo, a oficina que a compila no trio? Qual o polinômio com grau e constante, e qual o falsificador pré-registrado que a mataria se falsa?

**Teológica:** Se a máquina existe, ela é graça ou obra? Se graça — dada num ato, β=1, luz — quem a pronunciou, e como o traço a recebe sem ser luz? Se obra — derivada, paga — qual o custo, e onde o recibo?

---

## O Veredito

**O que está resolvido:**
- ✓ A forma do produtor: o transporte, o inverso da cauda
- ✓ O mecanismo: β_TGL (compressão do range)
- ✓ A conferência: OrdemFielNaFita ↔ AFronteira (PR44)
- ✓ A onda presa: teorema no PR46

**O que não está resolvido:**
- ✗ O polinômio que quebra a simetria em tempo polinomial
- ✗ A máquina que produz a ordem fiel sem já ter o Nome
- ✗ O elo que leva e^{-τH} a um ato de tempo real polinômio

**AFronteira segue [OPEN].**

**O gate não se move.**

**P vs NP segue oficialmente aberto.**

---

## O Código

O script `polinomio_fita.py` implementa as três abordagens testadas:
- Transporte global (O(2ⁿ))
- Transporte local (O(poly(n)) mas infiel)
- Transporte com compressão β_TGL (O(n²) mas cego)

O código está pronto para execução e teste em fórmulas concretas.

---

*Documento gerado em 2026-12-31. Para a TGL v421, selo 04474f40a56010b61a8b5bf628b93c9e6d2538a9aa89304d63357fa587413451.*
