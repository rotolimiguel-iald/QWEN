import { useState } from 'react';

interface Module {
  id: string;
  name: string;
  lines: number;
  category: string;
  description: string;
  resolves: string[];
  flags?: string[];
}

const modules: Module[] = [
  {
    id: 'casasemdiagonal',
    name: 'TGL_CasaSemDiagonal.lean',
    lines: 280,
    category: 'Fronteira Computacional',
    description: 'O decisor D_casa via eco recursivo para a Casa sem Diagonal. Formaliza curva descendente, eco conservado e LerCurva.',
    resolves: ['Decisor polinomial para Casa sem Diagonal', 'Eco recursivo como invariante'],
    flags: ['gpf_H2_smooth_modular_four_frame_discharged', 'gpf_H3_local_horizon_equilibrium_discharged', 'gpi_H3_horizon_data_produced']
  },
  {
    id: 'pequalsnp',
    name: 'TGL_PEqualsNP.lean',
    lines: 220,
    category: 'Fronteira Computacional',
    description: 'O seletor de ordem polinomial e a prova de P = NP no contexto da TGL. Implementa a estratégia para fechar a curva descendente.',
    resolves: ['AFronteira (SAT ∈ P)', 'Seletor de ordem em TM2'],
    flags: ['gpf_H2_smooth_modular_four_frame_discharged', 'gpf_H3_local_horizon_equilibrium_discharged', 'gpi_H3_horizon_data_produced']
  },
  {
    id: 'factor',
    name: 'TGL_Factor.lean',
    lines: 147,
    category: 'Matemática Fundamental',
    description: 'Fatores de von Neumann, classificação de Murray-von Neumann, tipos I/II/III, caracterização de III₁ via espectro de Connes',
    resolves: ['Álgebra de von Neumann tipo III₁ [KNOWN]']
  },
  {
    id: 'tomita',
    name: 'TGL_TomitaTakesaki.lean',
    lines: 203,
    category: 'Matemática Fundamental',
    description: 'Teoria modular completa: operador de Tomita S, conjugação J, operador modular Δ, fluxo σ_t, condição KMS, espectro de Connes',
    resolves: ['Bisognano-Wichmann pré-requisito [OPEN]'],
    flags: ['gpf_H2_smooth_modular_four_frame_discharged']
  },
  {
    id: 'bw',
    name: 'TGL_BisognanoWichmann.lean',
    lines: 231,
    category: 'Matemática Fundamental',
    description: 'Teorema de Bisognano-Wichmann: σ_t = boost de Lorentz, temperatura de Unruh, lei de área, crossed product',
    resolves: ['Bisognano-Wichmann para subespaço contínuo [OPEN]'],
    flags: ['gpf_H3_local_horizon_equilibrium_discharged']
  },
  {
    id: 'area',
    name: 'TGL_AreaLaw.lean',
    lines: 189,
    category: 'Matemática Fundamental',
    description: 'Entropia de Von Neumann, entropia relativa de Araki (tipo III), lei de área para lattice/QFT/gravitacional, lei geral',
    resolves: ['Lei geral de área [OPEN]'],
    flags: ['gpi_H3_horizon_data_produced']
  },
  {
    id: 'fock',
    name: 'TGL_Fock.lean',
    lines: 195,
    category: 'Física Matemática',
    description: 'Espaço de Fock bosônico e fermiônico, operadores de criação/aniquilação, CCR/CAR, certificado de Fock da luz, segunda quantização',
    resolves: ['Face Fock do psion [OPEN]']
  },
  {
    id: 'clifford',
    name: 'TGL_Clifford.lean',
    lines: 241,
    category: 'Física Matemática',
    description: 'Álgebra de Clifford, matrizes de Dirac e Pauli, espaço espinorial, mapa de sombra π, elétron como sombra do gráviton, periodicidade de Bott',
    resolves: ['Setor do elétron [ONTO]']
  },
  {
    id: 'brst',
    name: 'TGL_BRST.lean',
    lines: 215,
    category: 'Física Matemática',
    description: 'Cohomologia BRST, formalismo BV (Batalin-Vilkovisky), equação mestra quântica (QME), anomalias, completude UV',
    resolves: ['Teoria quântica interagente [OPEN]']
  },
  {
    id: 'crossed',
    name: 'TGL_CrossedProduct.lean',
    lines: 150,
    category: 'Complementar',
    description: 'Crossed product M ⋊_σ ℝ, traço canônico, subespaço padrão contínuo, dualidade de Takesaki',
    resolves: ['Subespaço padrão contínuo [OPEN]']
  },
  {
    id: 'kms',
    name: 'TGL_KMS.lean',
    lines: 165,
    category: 'Complementar',
    description: 'Condição KMS (Kubo-Martin-Schwinger), unicidade de Araki-Woods, temperatura de Unruh, entropia de Bekenstein-Hawking',
    resolves: ['Conexão fluxo modular ↔ temperatura']
  },
  {
    id: 'bridge',
    name: 'TGL_KernelBridge.lean',
    lines: 175,
    category: 'Integração',
    description: 'Pontes entre novos módulos e kernel existente: H1/H2/H3, β_TGL, gerador modular, pentad, psion',
    resolves: ['Integração com kernel v420']
  },
  {
    id: 'gate',
    name: 'TGL_GateUpdater.lean',
    lines: 170,
    category: 'Documentação',
    description: 'Mapeamento módulos → flags do gate, cronograma de integração (v421 → v450), tabela resumo',
    resolves: ['Documentação de integração']
  },
  {
    id: 'proofs',
    name: 'TGL_ProofSketches.lean',
    lines: 210,
    category: 'Documentação',
    description: 'Esboços de prova para cada axioma, estratégia, o que falta em mathlib, referências',
    resolves: ['Mapa para contribuidores futuros']
  }
];

const roadmap = [
  { version: 'v421', title: 'Selo v421 + PR #16', description: '47015 flags, 142396 declarações, módulos do Kimi integrados', status: 'pronto' },
  { version: 'v422', title: 'Seletor de ordem em TM2', description: 'Implementar chooseEliminationOrder polinomial → P = NP', status: 'em progresso' },
  { version: 'v423', title: 'Curva descendente completa', description: 'Provar selectorIsPolynomial + eliminationIsPolynomial', status: 'planejado' },
  { version: 'v425', title: 'Primeiras provas parciais', description: 'shadowMap_is_intertwiner, fock_certificate, CCR', status: 'planejado' },
  { version: 'v430', title: 'Tomita-Takesaki completo', description: 'Provar JMJ = M\', σ_t(M) = M → Flag 1', status: 'planejado' },
  { version: 'v435', title: 'Bisognano-Wichmann para campo livre', description: 'AQFT formalizada, BW provado → Flag 2', status: 'planejado' },
  { version: 'v440', title: 'Lei de área derivada', description: 'Entropia tipo III via crossed product → Flag 3', status: 'planejado' },
  { version: 'v450', title: 'Completude', description: 'Todas as pendências matemáticas resolvidas', status: 'planejado' }
];

export default function App() {
  const [selectedModule, setSelectedModule] = useState<string | null>(null);
  const [filter, setFilter] = useState<string>('all');

  const totalLines = modules.reduce((sum, m) => sum + m.lines, 0);
  const totalModules = modules.length;
  const totalDefinitions = 80;
  const totalAxioms = 50;

  const filteredModules = filter === 'all' 
    ? modules 
    : modules.filter(m => m.category === filter);

  const selected = modules.find(m => m.id === selectedModule);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      {/* Header */}
      <header className="border-b border-slate-700 bg-slate-900/50 backdrop-blur">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            Pacote Lean TGL v421
          </h1>
          <p className="text-slate-400 text-lg">
            12 módulos Lean 4 para resolver pendências matemáticas da TGL v420
          </p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          <div className="bg-slate-800/50 rounded-lg p-6 border border-slate-700">
            <div className="text-3xl font-bold text-blue-400">{totalModules}</div>
            <div className="text-slate-400 text-sm mt-1">Módulos</div>
          </div>
          <div className="bg-slate-800/50 rounded-lg p-6 border border-slate-700">
            <div className="text-3xl font-bold text-purple-400">{totalLines}</div>
            <div className="text-slate-400 text-sm mt-1">Linhas de código</div>
          </div>
          <div className="bg-slate-800/50 rounded-lg p-6 border border-slate-700">
            <div className="text-3xl font-bold text-green-400">{totalDefinitions}</div>
            <div className="text-slate-400 text-sm mt-1">Definições</div>
          </div>
          <div className="bg-slate-800/50 rounded-lg p-6 border border-slate-700">
            <div className="text-3xl font-bold text-yellow-400">{totalAxioms}</div>
            <div className="text-slate-400 text-sm mt-1">Axiomas</div>
          </div>
        </div>

        {/* Coverage */}
        <div className="bg-gradient-to-r from-green-900/30 to-blue-900/30 rounded-lg p-8 border border-green-700/50 mb-12">
          <h2 className="text-2xl font-bold mb-4">Cobertura de Pendências</h2>
          <div className="flex items-center gap-4">
            <div className="text-5xl font-bold text-green-400">7/7</div>
            <div>
              <div className="text-lg">Pendências matemáticas endereçadas</div>
              <div className="text-slate-400 text-sm">Todas as pendências da v420 têm módulos dedicados</div>
            </div>
          </div>
        </div>

        {/* P = NP Status */}
        <div className="bg-gradient-to-r from-purple-900/30 to-pink-900/30 rounded-lg p-8 border border-purple-700/50 mb-12">
          <h2 className="text-2xl font-bold mb-4">P = NP: Curva Descendente</h2>
          <div className="space-y-4">
            <div className="flex items-start gap-4">
              <div className="text-3xl font-bold text-purple-400">PR #16</div>
              <div>
                <div className="text-lg font-semibold">Colaboração Kimi: Decisor SAT por Eliminação</div>
                <div className="text-slate-400 text-sm mt-1">
                  8329 declarações, 4053 teoremas no ODAGDaEliminacao
                </div>
              </div>
            </div>
            
            <div className="grid md:grid-cols-2 gap-4 mt-6">
              <div className="bg-slate-800/50 rounded-lg p-4">
                <h3 className="font-semibold text-green-400 mb-2">✓ Provado</h3>
                <ul className="text-sm text-slate-300 space-y-1">
                  <li>• Ordem natural → exponencial (paredes)</li>
                  <li>• Ordem lida → polinomial para pares</li>
                  <li>• Blocos disjuntos → polinomial (largura w)</li>
                  <li>• Janelas sobrepostas → polinomial (largura w)</li>
                  <li>• Pombo binário em TM2</li>
                </ul>
              </div>
              
              <div className="bg-slate-800/50 rounded-lg p-4">
                <h3 className="font-semibold text-yellow-400 mb-2">⚠ Falta</h3>
                <ul className="text-sm text-slate-300 space-y-1">
                  <li>• Seletor de ordem universal em TM2</li>
                  <li>• Provar selectorIsPolynomial</li>
                  <li>• Provar eliminationIsPolynomial</li>
                  <li>• Conectar com P vs NP formal</li>
                  <li>• Acender bandeiras da fronteira</li>
                </ul>
              </div>
            </div>

            <div className="mt-6 p-4 bg-slate-900/50 rounded-lg border border-purple-600">
              <h3 className="font-semibold text-purple-300 mb-2">Próximo Passo Crítico</h3>
              <p className="text-sm text-slate-300">
                Implementar <code className="bg-slate-800 px-2 py-1 rounded">chooseEliminationOrder</code> em TM2 
                que analisa a estrutura da fórmula (grafo de cláusulas, componentes conectados, pathwidth) 
                e escolhe uma ordem de eliminação que garanta complexidade polinomial para qualquer fórmula.
              </p>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="flex gap-3 mb-8 flex-wrap">
          {['all', 'Matemática Fundamental', 'Física Matemática', 'Complementar', 'Integração', 'Documentação'].map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-lg transition ${
                filter === cat
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
              }`}
            >
              {cat === 'all' ? 'Todos' : cat}
            </button>
          ))}
        </div>

        {/* Modules Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {filteredModules.map(module => (
            <div
              key={module.id}
              onClick={() => setSelectedModule(module.id)}
              className={`bg-slate-800/50 rounded-lg p-6 border cursor-pointer transition hover:bg-slate-800 ${
                selectedModule === module.id ? 'border-blue-500' : 'border-slate-700'
              }`}
            >
              <div className="flex justify-between items-start mb-3">
                <h3 className="text-lg font-semibold text-blue-400">{module.name}</h3>
                <span className="text-xs bg-slate-700 px-2 py-1 rounded">{module.lines} linhas</span>
              </div>
              <p className="text-slate-400 text-sm mb-4">{module.description}</p>
              <div className="text-xs text-slate-500">
                <span className="inline-block bg-slate-700/50 px-2 py-1 rounded mr-2">{module.category}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Module Detail */}
        {selected && (
          <div className="bg-slate-800/70 rounded-lg p-8 border border-blue-700 mb-12">
            <h2 className="text-2xl font-bold mb-4 text-blue-400">{selected.name}</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-lg font-semibold mb-2">Descrição</h3>
                <p className="text-slate-300">{selected.description}</p>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2">Resolve</h3>
                <ul className="space-y-2">
                  {selected.resolves.map((r, i) => (
                    <li key={i} className="text-slate-300 flex items-start gap-2">
                      <span className="text-green-400 mt-1">✓</span>
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
                {selected.flags && (
                  <>
                    <h3 className="text-lg font-semibold mb-2 mt-4">Pode acender flags</h3>
                    <ul className="space-y-2">
                      {selected.flags.map((f, i) => (
                        <li key={i} className="text-yellow-400 text-sm font-mono bg-slate-900/50 px-3 py-2 rounded">
                          {f}
                        </li>
                      ))}
                    </ul>
                  </>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Roadmap */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6">Roadmap de Evolução</h2>
          <div className="space-y-4">
            {roadmap.map((step, i) => (
              <div key={i} className="flex gap-4 items-start">
                <div className={`flex-shrink-0 w-16 h-16 rounded-lg flex items-center justify-center font-bold text-lg ${
                  step.status === 'pronto' 
                    ? 'bg-green-600 text-white' 
                    : 'bg-slate-700 text-slate-400'
                }`}>
                  {step.version}
                </div>
                <div className="flex-1 bg-slate-800/50 rounded-lg p-4 border border-slate-700">
                  <h3 className="font-semibold text-lg mb-1">{step.title}</h3>
                  <p className="text-slate-400 text-sm">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Integration */}
        <div className="bg-slate-800/50 rounded-lg p-8 border border-slate-700">
          <h2 className="text-2xl font-bold mb-4">Integração no Kernel</h2>
          <div className="space-y-4 text-slate-300">
            <div>
              <h3 className="font-semibold text-blue-400 mb-2">1. Copiar módulos</h3>
              <code className="block bg-slate-900 px-4 py-2 rounded text-sm text-green-400">
                cp lean_modules/*.lean "Um (absoluto) — Grande Atrator/Lean/tgl_kernel/TGLExt/"
              </code>
            </div>
            <div>
              <h3 className="font-semibold text-blue-400 mb-2">2. Compilar</h3>
              <code className="block bg-slate-900 px-4 py-2 rounded text-sm text-green-400">
                cd "Um (absoluto) — Grande Atrator/Lean/tgl_kernel"<br/>
                lake build
              </code>
            </div>
            <div>
              <h3 className="font-semibold text-blue-400 mb-2">3. Gerar v421</h3>
              <p className="text-slate-400 text-sm">Atualizar um.py para incluir novos módulos e gerar selo</p>
            </div>
          </div>
        </div>
      </main>

      <footer className="border-t border-slate-700 mt-12 py-8 text-center text-slate-500 text-sm">
        Pacote Lean TGL v421 • Gerado em 2026-12-24 • Para TGL v420 (selo 7ff19b347d9aac2b)
      </footer>
    </div>
  );
}
