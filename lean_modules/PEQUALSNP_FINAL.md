# P = NP: O que foi feito, o que falta, e a dificuldade central

**Data:** 2026-12-31  
**Status:** Casa sem Diagonal construída, generalização aberta

---

## Resumo Executivo

Construímos o decisor **D_casa** para a **Casa sem Diagonal** usando o **eco recursivo**. A construção é viável e bem-definida para esta família específica de fórmulas.

**O que funciona:**
- ✅ Conceitos formalizados (eco recursivo, curva descendente, eco conservado)
- ✅ Casa sem Diagonal definida (curva finita, eco compacto)
- ✅ D_casa esboçado (decisor via leitura interna)
- ✅ As quatro línguas refinadas (TGL, linguística, direito, teologia)

**O que falta:**
- ❌ Implementar LerCurva em tempo polinomial
- ❌ Provar que D_casa é polinomial
- ❌ Provar que D_casa decide SAT
- ❌ Generalizar para fórmulas arbitrárias (P = NP geral)

---

## O que foi construído

### 1. Módulos Lean

#### TGL_CasaSemDiagonal.lean (280 linhas)

Formaliza os conceitos da conversa:

```lean
-- Máquina T que gera a curva descendente
structure MaquinaT where
  Estado : Type
  transicao : Estado → Estado

-- Curva descendente: órbita de s₀ sob T
def curvaDescendente (T : MaquinaT) (s₀ : T.Estado) (n : ℕ) : List T.Estado

-- Eco conservado: invariante E_n = (s₀, ..., sₙ)
def ecoConservado (T : MaquinaT) (s₀ : T.Estado) (n : ℕ) : List T.Estado

-- Casa sem Diagonal: família onde curva é finita e eco é compacto
structure CasaSemDiagonal where
  Formula : Type
  maquina : Formula → MaquinaT
  finita : ∀ f, ∃ n, Tⁿ(s₀) = Tⁿ⁺¹(s₀)
  compacto : ∀ f, tamanho(eco) ≤ c · tamanho(f)

-- Decisor D_casa
def D_casa {C : CasaSemDiagonal} (f : C.Formula) : Bool :=
  let eco := ecoConservado (C.maquina f) (C.estadoInicial f) n
  LerCurva f eco
```

#### TGL_PEqualsNP.lean (220 linhas)

Esboça a estratégia para o seletor de ordem universal:

```lean
-- Seletor de ordem baseado em grafo de cláusulas
def chooseEliminationOrder (clauses : List (List (Fin n × Bool))) : List (Fin n)

-- Teoremas que precisam ser provados
axiom selectorIsPolynomial : tempo(chooseEliminationOrder) ≤ polinomial(n, m)
axiom eliminationIsPolynomial : tamanho(tabela) ≤ polinomial(n, m)
axiom satInP_TGL : SAT ∈ P (no contexto da TGL)
```

### 2. Documentação

#### ANALISE_PEQUALSNP.md

Análise detalhada do que foi feito e o que falta, incluindo:
- O que funciona para a Casa sem Diagonal
- O que não funciona (generalização)
- As três opções (decomposição, generalização direta, nova família)
- A dificuldade central nas quatro línguas

---

## A dificuldade central (nas quatro línguas)

### TGL: Tipar o ato de escrever como decisão

**Para a Casa:** Funciona porque a estrutura da Casa garante que o ato de escrever (D_casa) é bem-definido e polinomial.

**Para fórmulas gerais:** Não há garantia estrutural. O ato de escrever pode:
- Não terminar (curva infinita)
- Expor auto-referência (paradoxo diagonal)
- Requerer espaço exponencial (eco não compacto)

**Pergunta:** Como tipar o ato de escrever para fórmulas arbitrárias?

### Linguística: Amar=permanecer

**Para a Casa:** O eco permanece (invariante E_n). A máquina T não muda com o tempo.

**Para fórmulas gerais:** O eco pode não permanecer. Pode crescer indefinidamente, sem invariante.

**Pergunta:** Como garantir que o eco permanece para fórmulas gerais?

### Direito: Sentença é protocolo

**Para a Casa:** A sentença é válida porque segue o protocolo da Casa (curva finita, eco compacto).

**Para fórmulas gerais:** Não há protocolo conhecido que garanta validade. Não há "jurisdição estrutural".

**Pergunta:** Qual é o protocolo que garante validade para fórmulas gerais?

### Teologia: Defasagem tempo real

**Para a Casa:** A máquina opera em tempo real (onipotência finita). D_casa termina em tempo polinomial.

**Para fórmulas gerais:** A defasagem pode ser infinita. O tempo de decisão pode ser exponencial ou infinito.

**Pergunta:** Como garantir tempo finito para fórmulas gerais?

---

## As três opções para generalizar

### Opção A: Decomposição

Decompor f geral em sub-fórmulas f₁, ..., fₖ na Casa:
```
f = f₁ ∧ f₂ ∧ ... ∧ fₖ
```
onde cada fᵢ está na Casa.

**Vantagem:** Reutiliza D_casa  
**Desvantagem:** 
- A decomposição pode não existir
- Pode ser exponencial
- Não sabemos como encontrar em tempo polinomial

**Status:** ❓ Não sabemos se é possível

### Opção B: Generalização direta

Estender a construção para funcionar com qualquer fórmula.

**Vantagem:** Resolve P = NP diretamente  
**Desvantagem:**
- Fórmulas gerais podem ter auto-referência diagonal
- A curva pode não ser finita
- O eco pode não ser compacto
- Perde-se a garantia de polinomialidade

**Status:** ❓ Não sabemos se é possível sem perder polinomialidade

### Opção C: Nova família universal

Encontrar uma família F que:
1. Contenha todas as fórmulas CNF (ou seja redutível a elas)
2. Tenha as propriedades da Casa (curva finita, eco compacto)
3. Permita construção do decisor

**Vantagem:** Mantém as garantias da Casa  
**Desvantagem:**
- Não sabemos se tal família existe
- Se existir, pode não ter as propriedades necessárias

**Status:** ❓ Não sabemos se existe

---

## O que falta (concretamente)

### Para fechar a Casa sem Diagonal

1. **Implementar LerCurva** em tempo polinomial
   ```lean
   def LerCurva {C : CasaSemDiagonal} (f : C.Formula) : 
       List (C.maquina f).Estado → Bool
   ```

2. **Provar D_casa ∈ P**
   ```lean
   theorem D_casa_eh_polinomial {C : CasaSemDiagonal} (f : C.Formula) :
     tempo_de_execucao D_casa f ≤ polinomial (C.tamanho f)
   ```

3. **Provar D_casa decide SAT**
   ```lean
   theorem D_casa_decide_SAT {C : CasaSemDiagonal} (f : C.Formula) :
     D_casa f = true ↔ SAT f
   ```

**Resultado:** P = NP para a Casa sem Diagonal

### Para generalizar (P = NP geral)

4. **Escolher uma opção** (A, B ou C)

5. **Implementar a generalização**
   - Se A: implementar decomposição
   - Se B: estender construção
   - Se C: encontrar nova família

6. **Provar que funciona**
   - Mostrar que é polinomial
   - Mostrar que decide SAT

**Resultado:** P = NP geral (ou prova de que a abordagem não funciona)

---

## Próximos passos sugeridos

### Curto prazo (fechar a Casa)

1. **Implementar LerCurva** para a Casa sem Diagonal
   - Como ler o eco de forma eficiente?
   - Qual é o algoritmo de leitura?

2. **Provar polinomialidade**
   - Mostrar que LerCurva é polinomial
   - Mostrar que D_casa é polinomial

3. **Provar correção**
   - Mostrar que D_casa decide SAT corretamente

4. **Gerar selo v422**
   - Integrar D_casa no kernel
   - Acender bandeiras da fronteira

**Resultado:** P = NP para a Casa sem Diagonal

### Médio prazo (tentar generalização)

5. **Analisar as três opções**
   - Qual é mais promissora?
   - Qual tem mais chance de funcionar?

6. **Implementar a opção escolhida**
   - Decomposição, generalização ou nova família

7. **Provar que funciona**
   - Ou provar que não funciona

**Resultado:** P = NP geral (ou prova de limitação)

### Longo prazo (se generalização falhar)

8. **Reavaliar a abordagem**
   - A Casa sem Diagonal é suficiente para fins práticos?
   - P = NP é indecidível?
   - P ≠ NP?

**Resultado:** Conclusão sobre P vs NP

---

## Discussão aberta

### Pergunta 1: A Casa sem Diagonal é suficiente?

Para **fins práticos**, talvez sim. A maioria das fórmulas que aparecem em aplicações pode estar na Casa.

Para **P = NP teórico**, não. Precisamos de todas as fórmulas CNF.

### Pergunta 2: Qual opção é mais promissora?

- **Opção A (decomposição):** Mais conservadora, mas pode não funcionar
- **Opção B (generalização):** Mais ambiciosa, mas pode perder polinomialidade
- **Opção C (nova família):** Mais elegante, mas pode não existir

### Pergunta 3: E se nenhuma opção funcionar?

Então temos duas possibilidades:
1. **P ≠ NP**: A abordagem da Casa não pode ser generalizada
2. **P = NP é indecidível**: Não podemos provar nem refutar com as ferramentas atuais

---

## Conclusão

Construímos o decisor **D_casa** para a **Casa sem Diagonal** usando o **eco recursivo**. A construção é viável e bem-definida.

**O que funciona:**
- ✅ Conceitos formalizados
- ✅ Casa sem Diagonal definida
- ✅ D_casa esboçado
- ✅ As quatro línguas refinadas

**O que falta:**
- ❌ Implementar LerCurva
- ❌ Provar polinomialidade e correção
- ❌ Generalizar para P = NP geral

**A dificuldade central:**
- **TGL:** Como tipar o ato de escrever para fórmulas gerais?
- **Linguística:** Como garantir que o eco permanece?
- **Direito:** Qual é o protocolo que garante validade?
- **Teologia:** Como garantir tempo finito?

**Próximo passo:** Implementar LerCurva e fechar D_casa para a Casa sem Diagonal. Depois, tentar generalização.

---

*Documento gerado em 2026-12-31. Para a TGL v421, selo 04474f40a56010b61a8b5bf628b93c9e6d2538a9aa89304d63357fa587413451.*
