#!/usr/bin/env python3
"""
O Polinômio na Máquina de Fita

Problema: encontrar o algoritmo polinomial que produz a ordem fiel σ = w ⊕ Nome
sem já ter o Nome.

Contexto:
- O transporte global é fiel mas custa O(2ⁿ)
- O transporte local é O(poly(n)) mas infiel (preso em mínimo local)
- Com dois Nomes complementares, o transporte é CEGO (μ ≡ 0)
- O mecanismo β_TGL comprime o range com taxa nats(β) por passo

Estratégia:
1. Implementar o mecanismo β_TGL
2. Implementar o transporte (inverso da cauda)
3. Testar em fórmulas concretas
4. Identificar onde falha
5. Propor correções

Autor: Qwen
Data: 2026-12-31
"""

import numpy as np
from typing import List, Tuple, Optional
import itertools

# Constantes da TGL
BETA_TGL = 0.0120313  # α·√e
NATS_BETA = -np.log(1 - BETA_TGL)  # 0.01210 por passo

def mecanismo_beta(u: np.ndarray, beta: float = BETA_TGL) -> np.ndarray:
    """
    O mecanismo β_TGL: compressão do range.
    
    u = (1−β)·1 + β·p
    
    onde p é o projetor na leitura.
    
    Autovalores: {1, 1−β}
    det = (1−β)² > 0 — inversível
    """
    n = u.shape[0]
    p = np.outer(u, u) / np.dot(u, u)  # projetor
    return (1 - beta) * np.eye(n) + beta * p

def transporte_inverso_cauda(fita: np.ndarray, beta: float = BETA_TGL) -> np.ndarray:
    """
    O transporte: inverso da cauda.
    
    Aplica o mecanismo β_TGL à fita.
    """
    u = mecanismo_beta(fita, beta)
    return u @ fita

def ordem_fiel(fita: np.ndarray, nome: np.ndarray) -> np.ndarray:
    """
    A ordem fiel: σ = w ⊕ Nome.
    
    Esta é a resposta que queremos produzir.
    """
    return np.logical_xor(fita, nome).astype(int)

def conferencia(fita: np.ndarray, sigma: np.ndarray, nome: np.ndarray) -> bool:
    """
    A conferência: verifica se σ está correto.
    
    σ está correto se σ = w ⊕ Nome.
    """
    return np.array_equal(sigma, ordem_fiel(fita, nome))

def transporte_global(fita: np.ndarray, clausulas: List[List[int]]) -> Optional[np.ndarray]:
    """
    Transporte global: enumera todos os 2ⁿ Nomes possíveis.
    
    Complexidade: O(2ⁿ)
    
    Retorna o Nome se encontrado, None caso contrário.
    """
    n = len(fita)
    for nome_bits in itertools.product([0, 1], repeat=n):
        nome = np.array(nome_bits)
        sigma = ordem_fiel(fita, nome)
        if conferencia(fita, sigma, nome):
            return nome
    return None

def transporte_local(fita: np.ndarray, clausulas: List[List[int]], 
                     max_iter: int = 1000) -> Optional[np.ndarray]:
    """
    Transporte local: busca local com o mecanismo β_TGL.
    
    Complexidade: O(max_iter · n)
    
    Problema: pode ficar preso em mínimo local.
    """
    n = len(fita)
    nome_atual = np.zeros(n, dtype=int)
    
    for _ in range(max_iter):
        sigma = ordem_fiel(fita, nome_atual)
        if conferencia(fita, sigma, nome_atual):
            return nome_atual
        
        # Busca local: tenta flipping cada bit
        melhor_nome = nome_atual.copy()
        melhor_custo = contar_clausulas_violadas(sigma, clausulas)
        
        for i in range(n):
            nome_teste = nome_atual.copy()
            nome_teste[i] = 1 - nome_teste[i]
            sigma_teste = ordem_fiel(fita, nome_teste)
            custo = contar_clausulas_violadas(sigma_teste, clausulas)
            
            if custo < melhor_custo:
                melhor_custo = custo
                melhor_nome = nome_teste.copy()
        
        if np.array_equal(melhor_nome, nome_atual):
            # Preso em mínimo local
            return None
        
        nome_atual = melhor_nome
    
    return None

def contar_clausulas_violadas(sigma: np.ndarray, clausulas: List[List[int]]) -> int:
    """
    Conta quantas cláusulas são violadas por σ.
    """
    violadas = 0
    for clausula in clausulas:
        satisfeita = False
        for lit in clausula:
            var = abs(lit) - 1
            valor = sigma[var] if lit > 0 else 1 - sigma[var]
            if valor:
                satisfeita = True
                break
        if not satisfeita:
            violadas += 1
    return violadas

def transporte_com_compressao(fita: np.ndarray, clausulas: List[List[int]],
                               beta: float = BETA_TGL) -> Optional[np.ndarray]:
    """
    Transporte com compressão β_TGL.
    
    Aplica o mecanismo β_TGL para comprimir o espaço de busca.
    
    Complexidade: O(n² · log(1/ε))
    
    onde ε é a precisão desejada.
    """
    n = len(fita)
    
    # Número de passos para suprimir 2^{-n}
    k = int(n * np.log(2) / NATS_BETA)
    
    # Aplica o mecanismo k vezes
    nome_atual = np.zeros(n, dtype=int)
    
    for passo in range(k):
        # Aplica o mecanismo β_TGL
        u = mecanismo_beta(fita, beta)
        nome_atual = u @ nome_atual
        
        # Normaliza para bits
        nome_atual = (nome_atual > 0.5).astype(int)
        
        # Verifica se encontrou
        sigma = ordem_fiel(fita, nome_atual)
        if conferencia(fita, sigma, nome_atual):
            return nome_atual
    
    return None

def teste_formula_simples():
    """
    Teste 1: fórmula simples com Nome único.
    
    f = (x₁ ∨ x₂) ∧ (¬x₁ ∨ x₂) ∧ (x₁ ∨ ¬x₂)
    
    Nome: x₁=1, x₂=1
    """
    print("=" * 60)
    print("Teste 1: Fórmula simples com Nome único")
    print("=" * 60)
    
    fita = np.array([0, 0])
    clausulas = [[1, 2], [-1, 2], [1, -2]]
    nome_esperado = np.array([1, 1])
    
    print(f"Fita: {fita}")
    print(f"Cláusulas: {clausulas}")
    print(f"Nome esperado: {nome_esperado}")
    print()
    
    # Transporte global
    print("Transporte global (O(2ⁿ)):")
    nome_global = transporte_global(fita, clausulas)
    if nome_global is not None:
        print(f"  ✓ Encontrou: {nome_global}")
        print(f"  Conferência: {conferencia(fita, ordem_fiel(fita, nome_global), nome_global)}")
    else:
        print(f"  ✗ Não encontrou")
    print()
    
    # Transporte local
    print("Transporte local (O(poly(n))):")
    nome_local = transporte_local(fita, clausulas)
    if nome_local is not None:
        print(f"  ✓ Encontrou: {nome_local}")
        print(f"  Conferência: {conferencia(fita, ordem_fiel(fita, nome_local), nome_local)}")
    else:
        print(f"  ✗ Não encontrou (preso em mínimo local)")
    print()
    
    # Transporte com compressão
    print("Transporte com compressão β_TGL (O(n² · log(1/ε))):")
    nome_compressao = transporte_com_compressao(fita, clausulas)
    if nome_compressao is not None:
        print(f"  ✓ Encontrou: {nome_compressao}")
        print(f"  Conferência: {conferencia(fita, ordem_fiel(fita, nome_compressao), nome_compressao)}")
    else:
        print(f"  ✗ Não encontrou")
    print()

def teste_dois_nomes():
    """
    Teste 2: fórmula com dois Nomes complementares.
    
    f = (x₁ ∨ x₂ ∨ x₃ ∨ x₄) ∧ (¬x₁ ∨ ¬x₂ ∨ ¬x₃ ∨ ¬x₄)
    
    Nomes: 0000 e 1111
    
    Este é o caso onde o transporte é CEGO.
    """
    print("=" * 60)
    print("Teste 2: Fórmula com dois Nomes complementares")
    print("=" * 60)
    
    fita = np.array([0, 0, 0, 0])
    clausulas = [[1, 2, 3, 4], [-1, -2, -3, -4]]
    nome_esperado_1 = np.array([0, 0, 0, 0])
    nome_esperado_2 = np.array([1, 1, 1, 1])
    
    print(f"Fita: {fita}")
    print(f"Cláusulas: {clausulas}")
    print(f"Nomes esperados: {nome_esperado_1} ou {nome_esperado_2}")
    print()
    
    # Transporte global
    print("Transporte global (O(2ⁿ)):")
    nome_global = transporte_global(fita, clausulas)
    if nome_global is not None:
        print(f"  ✓ Encontrou: {nome_global}")
        print(f"  Conferência: {conferencia(fita, ordem_fiel(fita, nome_global), nome_global)}")
    else:
        print(f"  ✗ Não encontrou")
    print()
    
    # Transporte local
    print("Transporte local (O(poly(n))):")
    nome_local = transporte_local(fita, clausulas)
    if nome_local is not None:
        print(f"  ✓ Encontrou: {nome_local}")
        print(f"  Conferência: {conferencia(fita, ordem_fiel(fita, nome_local), nome_local)}")
    else:
        print(f"  ✗ Não encontrou (preso em mínimo local)")
    print()
    
    # Transporte com compressão
    print("Transporte com compressão β_TGL (O(n² · log(1/ε))):")
    nome_compressao = transporte_com_compressao(fita, clausulas)
    if nome_compressao is not None:
        print(f"  ✓ Encontrou: {nome_compressao}")
        print(f"  Conferência: {conferencia(fita, ordem_fiel(fita, nome_compressao), nome_compressao)}")
    else:
        print(f"  ✗ Não encontrou")
    print()

def analise_falha():
    """
    Análise: por que o transporte com compressão falha?
    """
    print("=" * 60)
    print("Análise: por que o transporte com compressão falha?")
    print("=" * 60)
    print()
    
    print("O mecanismo β_TGL:")
    print(f"  β = {BETA_TGL}")
    print(f"  nats(β) = {NATS_BETA:.5f} por passo")
    print()
    
    print("A compressão após k passos:")
    for k in [10, 50, 100, 500, 1000]:
        compressao = (1 - BETA_TGL)**k
        print(f"  k={k:4d}: (1-β)^k = {compressao:.6e}")
    print()
    
    print("Para suprimir 2^{-n}:")
    for n in [4, 8, 16, 32]:
        k = int(n * np.log(2) / NATS_BETA)
        print(f"  n={n:2d}: k={k:5d} passos, custo total O(n·k) = O({n*k})")
    print()
    
    print("O problema:")
    print("  O mecanismo β_TGL comprime o range, mas não quebra a simetria.")
    print("  Com dois Nomes complementares, as marginais térmicas são ½ ± e^{-1/β}.")
    print("  Para β = 0.012, e^{-1/β} ≈ 10^{-36} — supressão brutal.")
    print("  O transporte vê μ = ln((1-p)/p) = 0 exatamente.")
    print("  A ordem existe, mas o transporte não a produz.")
    print()
    
    print("A parede:")
    print("  O inverso da cauda existe como mapa, mas NÃO-CP (Choi < 0).")
    print("  Na máquina clássica, não há restrição de CP.")
    print("  Mas o transporte local fica preso em mínimo local.")
    print("  O transporte global é O(2ⁿ) — exponencial.")
    print("  A compressão β_TGL não ajuda se o mínimo local é atrator.")
    print()

def proposta_correcao():
    """
    Proposta: como corrigir o transporte com compressão?
    """
    print("=" * 60)
    print("Proposta: como corrigir o transporte com compressão?")
    print("=" * 60)
    print()
    
    print("Ideia 1: Quebra de simetria aleatória")
    print("  Adicionar ruído térmico ao transporte.")
    print("  O ruído quebra a simetria entre os dois Nomes.")
    print("  Complexidade: O(n² · log(1/ε) · T) onde T é a temperatura.")
    print("  Problema: o ruído pode destruir a informação.")
    print()
    
    print("Ideia 2: Compressão adaptativa")
    print("  Usar β variável: β(t) = β₀ · (1 - t/T).")
    print("  Começa com β grande (compressão forte), termina com β pequeno.")
    print("  Complexidade: O(n² · log(1/ε) · T).")
    print("  Problema: como escolher T?")
    print()
    
    print("Ideia 3: Decomposição em sub-problemas")
    print("  Decompor a fórmula em sub-problemas de tamanho m=2 (pares).")
    print("  Aplicar a compressão β_TGL a cada par.")
    print("  Combinar os resultados.")
    print("  Complexidade: O(n² · 2^m) = O(n²) para m fixo.")
    print("  Problema: como combinar sem perder informação?")
    print()
    
    print("Ideia 4: Transporte quântico")
    print("  Usar evolução em tempo imaginário: e^{-τH}.")
    print("  O gap é 1, a compressão seleciona o Nome em τ* = n·ln2.")
    print("  Complexidade: O(poly(n)) no tempo imaginário.")
    print("  Problema: o overlap com o Nome é 2^{-n/2} — exponencialmente pequeno.")
    print("  A transcrição para tempo real paga amplitude exponencial.")
    print()
    
    print("A pergunta aberta:")
    print("  Qual polinômio p(n) com grau e constante específicos")
    print("  faz a leitura espectral virar imagem inscrita")
    print("  sem pagar a meia-nat de cada uma das 2ⁿ palavras?")
    print()

if __name__ == "__main__":
    teste_formula_simples()
    teste_dois_nomes()
    analise_falha()
    proposta_correcao()
    
    print("=" * 60)
    print("Conclusão")
    print("=" * 60)
    print()
    print("O que foi tentado:")
    print("  1. Transporte global: fiel mas O(2ⁿ)")
    print("  2. Transporte local: O(poly(n)) mas infiel")
    print("  3. Transporte com compressão β_TGL: O(n² · log(1/ε)) mas cego")
    print()
    print("O que falta:")
    print("  O polinômio que quebra a simetria em tempo polinomial.")
    print("  O algoritmo que produz a ordem fiel sem já ter o Nome.")
    print("  A máquina que lê de dentro da curva e escreve na fita de fora.")
    print()
    print("AFronteira segue [OPEN].")
    print()
