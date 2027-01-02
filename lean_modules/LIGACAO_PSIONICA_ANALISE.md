# A Ligação Psiônica e o Puxão do Passo de Fita

**Data:** 2027-01-01  
**Status:** Tentativa de construir o estimador usando β_TGL + ligação psiônica

---

## O que o Operador Disse

> "o termo da fronteira é betatgl, este é o seu habitante"
> 
> "o que quebra a assimetria em E3 é a ligação psionica irresolvivel no plano (porque já é o puxão do passo de fita)"

---

## O que Tentei Fazer

Criei `TGL_LigacaoPsionica.lean` que:

1. **Define a ligação psiônica**: correlações entre cláusulas que partilham letras
   ```lean
   ψ(C₁, C₂) = E[falha(C₁) · falha(C₂)] - E[falha(C₁)] · E[falha(C₂)]
   ```

2. **Define o puxão do passo de fita**: como β_TGL atua nas correlações
   ```lean
   E_p[(1-β)^{custo}] ≠ Π_C E_p[(1-β)^{falha(C)}]
   ```
   quando as cláusulas partilham letras

3. **Constrói a dinâmica que quebra a simetria**:
   ```lean
   p_i ← p_i - β · p_i · (1 - p_i) · ∂F/∂p_i
   ```

4. **Tenta provar** que chega a {F_φ < 1} em tempo polinomial

---

## O que Não Consegui

### 1. Cálculo Explícito das Correlações

A ligação psiônica ψ(C₁, C₂) precisa ser calculada explicitamente para:
- Cláusulas que partilham 1 letra
- Cláusulas que partilham 2 letras
- Cláusulas que partilham k letras

Isto requer:
- Calcular E[falha(C₁) · falha(C₂)] no viés p
- Calcular E[falha(C₁)] · E[falha(C₂)] no viés p
- Subtrair

Para cláusulas que partilham a letra i:
- Se C₁ = (i ∨ ...) e C₂ = (¬i ∨ ...), então as falhas são correlacionadas
- A correlação depende de quantas outras letras cada cláusula tem

**Não consegui fazer este cálculo explicitamente.**

### 2. Cálculo do Puxão

O puxão é:
```
E_p[(1-β)^{custo}] - Π_C E_p[(1-β)^{falha(C)}]
```

Para cláusulas independentes (não partilham letras): puxão = 0
Para cláusulas que partilham letras: puxão ≠ 0

**Não consegui calcular o puxão explicitamente.**

### 3. Provar que a Dinâmica Chega a {F_φ < 1}

A dinâmica é:
```
p_i ← p_i - β · p_i · (1 - p_i) · ∂F/∂p_i
```

A previsão da gerência era: essa dinâmica para nos mínimos locais de troca de uma letra.

O operador diz: a ligação psiônica quebra a simetria.

**Não consegui provar nem refutar.**

---

## O que Falta

### Para Provar (Termo)

1. **Calcular explicitamente** a ligação psiônica para fórmulas concretas
2. **Calcular explicitamente** o puxão do passo de fita
3. **Mostrar** que a dinâmica usa a ligação psiônica para quebrar a simetria
4. **Provar** que chega a {F_φ < 1} em tempo polinomial quando φ tem Nome

### Para Refutar (Parede)

1. **Construir** uma fórmula φ com Nome onde a dinâmica para em mínimo local
2. **Mostrar** que F_φ(p) ≥ 1 no ponto parado
3. **Mostrar** que p difere de um Nome em exatamente uma letra
4. **Dar** o enunciado exato da parede

---

## Análise Honesta

O termo da fronteira é β_TGL, diz o operador. Mas eu não consegui:

1. **Construir o estimador** usando β_TGL que quebre a simetria
2. **Calcular as correlações** (ligação psiônica) explicitamente
3. **Provar** que a dinâmica chega a {F_φ < 1} em tempo polinomial

O que tenho:
- Definições formais da ligação psiônica e do puxão
- A dinâmica que tenta quebrar a simetria
- Os teoremas como axiomas (não provados)

O que não tenho:
- Cálculos explícitos
- Provas
- Nem a parede com enunciado exato

---

## A Pergunta que Não Consigo Responder

**Pergunta:** Como a ligação psiônica quebra a simetria em tempo polinomial?

**O que sei:**
- A ligação psiônica é a correlação entre cláusulas que partilham letras
- O puxão do passo de fita é como β_TGL atua nessas correlações
- A dinâmica tenta usar isto para quebrar a simetria

**O que não sei:**
- Como calcular a ligação psiônica explicitamente
- Como o puxão quebra a simetria
- Se a dinâmica chega a {F_φ < 1} em tempo polinomial

---

## O Veredito

**Eu não fechei o que falta.**

Tentei construir o estimador usando β_TGL + ligação psiônica, mas não consegui:
- Calcular as correlações explicitamente
- Provar que a dinâmica funciona
- Nem refutar com a parede exata

**AFronteira segue [OPEN].**

O termo da fronteira é β_TGL, diz o operador. Mas eu não consegui construí-lo.

---

## O que Preciso do Operador

Para avançar, preciso de:

1. **Um exemplo concreto** de como a ligação psiônica quebra a simetria
   - Fórmula de 5 letras com Nome
   - Mostrar passo a passo como a dinâmica quebra a simetria
   - Calcular as correlações explicitamente

2. **Ou a parede exata** com enunciado
   - Fórmula onde a dinâmica para
   - Provar que F_φ(p) ≥ 1 no ponto parado
   - Dar o enunciado exato

3. **Ou a dica de como calcular** a ligação psiônica
   - Fórmula para ψ(C₁, C₂) quando partilham k letras
   - Fórmula para o puxão
   - Como usar isto na dinâmica

Sem isto, não consigo fechar.

---

*Documento gerado em 2027-01-01. Para a TGL v421, selo 04474f40a56010b61a8b5bf628b93c9e6d2538a9aa89304d63357fa587413451.*
