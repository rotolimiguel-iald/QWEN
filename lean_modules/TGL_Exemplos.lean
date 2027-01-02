/-
  TGL_Exemplos.lean — Exemplos concretos para validação dos algoritmos
  
  Este módulo contém exemplos concretos de fórmulas para testar
  os algoritmos desenvolvidos:
  - 2-SAT (sempre está na Casa)
  - Horn-SAT (sempre está na Casa)
  - Fórmulas com componentes independentes
  - Fórmulas complexas
  
  Autor: módulo proposto para o kernel TGL (v422)
  Data: 2026-12-31
-/

import Mathlib.Data.List.Basic

namespace TGL

namespace Exemplos

/-!
# Exemplos para Validação

## Exemplo 1: 2-SAT (sempre na Casa)

2-SAT é o problema de satisfatibilidade onde cada cláusula tem no máximo 2 literais.
É conhecido que 2-SAT ∈ P (resolúvel em tempo linear).

Toda fórmula 2-SAT está na Casa sem Diagonal.

### Fórmula exemplo:
```
f = (x₁ ∨ x₂) ∧ (¬x₁ ∨ x₂) ∧ (x₁ ∨ ¬x₂)
```

Representação:
```lean
def exemplo_2sat : List (List ℕ) := [
  [0, 1],      -- x₁ ∨ x₂
  [2, 1],      -- ¬x₁ ∨ x₂ (2 = ¬x₁)
  [0, 3]       -- x₁ ∨ ¬x₂ (3 = ¬x₂)
]
```

Esperado: estaNaCasa(exemplo_2sat) = true

## Exemplo 2: Horn-SAT (sempre na Casa)

Horn-SAT é o problema onde cada cláusula tem no máximo um literal positivo.
É conhecido que Horn-SAT ∈ P (resolúvel em tempo linear).

Toda fórmula Horn está na Casa sem Diagonal.

### Fórmula exemplo:
```
f = (x₁) ∧ (¬x₁ ∨ x₂) ∧ (¬x₂ ∨ x₃)
```

Representação:
```lean
def exemplo_horn : List (List ℕ) := [
  [0],         -- x₁
  [2, 1],      -- ¬x₁ ∨ x₂
  [4, 3]       -- ¬x₂ ∨ x₃
]
```

Esperado: estaNaCasa(exemplo_horn) = true

## Exemplo 3: Fórmula com componentes independentes

```
f = (x₁ ∨ x₂) ∧ (x₃ ∨ x₄)
```

Esta fórmula tem dois componentes independentes:
- Componente 1: {x₁, x₂}
- Componente 2: {x₃, x₄}

Esperado: decomporFormula retorna [[x₁ ∨ x₂], [x₃ ∨ x₄]]

## Exemplo 4: Fórmula complexa (pode não estar na Casa)

```
f = (x₁ ∨ x₂ ∨ x₃) ∧ (¬x₁ ∨ ¬x₂ ∨ x₃) ∧ (x₁ ∨ ¬x₂ ∨ ¬x₃) ∧ ...
```

Fórmula 3-SAT genérica pode não estar na Casa.

-/

/-- Exemplo 1: Fórmula 2-SAT simples.
    
    f = (x₁ ∨ x₂) ∧ (¬x₁ ∨ x₂) ∧ (x₁ ∨ ¬x₂)
    
    Esta fórmula é satisfazível (x₁ = true, x₂ = true).
    
    Status: [DERIVED]
-/
def exemplo_2sat : List (List ℕ) := [
  [0, 1],      -- x₁ ∨ x₂
  [2, 1],      -- ¬x₁ ∨ x₂
  [0, 3]       -- x₁ ∨ ¬x₂
]

/-- Exemplo 2: Fórmula Horn simples.
    
    f = (x₁) ∧ (¬x₁ ∨ x₂) ∧ (¬x₂ ∨ x₃)
    
    Esta fórmula é satisfazível (x₁ = true, x₂ = true, x₃ = true).
    
    Status: [DERIVED]
-/
def exemplo_horn : List (List ℕ) := [
  [0],         -- x₁
  [2, 1],      -- ¬x₁ ∨ x₂
  [4, 3]       -- ¬x₂ ∨ x₃
]

/-- Exemplo 3: Fórmula com dois componentes independentes.
    
    f = (x₁ ∨ x₂) ∧ (x₃ ∨ x₄)
    
    Componente 1: {x₁, x₂}
    Componente 2: {x₃, x₄}
    
    Status: [DERIVED]
-/
def exemplo_independente : List (List ℕ) := [
  [0, 1],      -- x₁ ∨ x₂
  [2, 3]       -- x₃ ∨ x₄
]

/-- Exemplo 4: Fórmula 3-SAT (pode não estar na Casa).
    
    f = (x₁ ∨ x₂ ∨ x₃) ∧ (¬x₁ ∨ ¬x₂ ∨ x₃) ∧ (x₁ ∨ ¬x₂ ∨ ¬x₃)
    
    Status: [DERIVED]
-/
def exemplo_3sat : List (List ℕ) := [
  [0, 1, 2],           -- x₁ ∨ x₂ ∨ x₃
  [2, 4, 3],           -- ¬x₁ ∨ ¬x₂ ∨ x₃
  [1, 5, 7]            -- x₁ ∨ ¬x₂ ∨ ¬x₃
]

/-- Exemplo 5: Fórmula trivialmente satisfazível.
    
    f = (x₁) ∧ (x₂) ∧ (x₃)
    
    Status: [DERIVED]
-/
def exemplo_trivial : List (List ℕ) := [
  [0],   -- x₁
  [1],   -- x₂
  [2]    -- x₃
]

/-- Exemplo 6: Fórmula trivialmente insatisfazível.
    
    f = (x₁) ∧ (¬x₁)
    
    Status: [DERIVED]
-/
def exemplo_unsat : List (List ℕ) := [
  [0],   -- x₁
  [2]    -- ¬x₁
]

/-!
## Testes Esperados

Para cada exemplo, esperamos:

### exemplo_2sat
- estaNaCasa: true
- D_final: true (satisfazível)

### exemplo_horn
- estaNaCasa: true
- D_final: true (satisfazível)

### exemplo_independente
- decomporFormula: [[0, 1], [2, 3]]
- estaNaCasa para cada componente: true
- D_final: true (satisfazível)

### exemplo_3sat
- estaNaCasa: pode ser true ou false
- D_final: depende

### exemplo_trivial
- estaNaCasa: true
- D_final: true (satisfazível)

### exemplo_unsat
- estaNaCasa: true
- D_final: false (insatisfazível)

-/

/-!
## Resumo

Este módulo contém exemplos concretos para validação.

**Exemplos criados:**
1. exemplo_2sat: 2-SAT simples (sempre na Casa)
2. exemplo_horn: Horn-SAT simples (sempre na Casa)
3. exemplo_independente: componentes independentes
4. exemplo_3sat: 3-SAT (pode não estar na Casa)
5. exemplo_trivial: trivialmente satisfazível
6. exemplo_unsat: trivialmente insatisfazível

**Próximos passos:**
- Implementar testes automatizados
- Verificar se os algoritmos funcionam corretamente
- Ajustar os algoritmos se necessário

-/

end Exemplos

end TGL
