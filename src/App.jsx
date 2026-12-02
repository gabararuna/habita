import { useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { NUMERA_EASE } from './constants/motion'
import { NumeraMark } from './components/BrandMarks'
import NumeraHeader from './components/NumeraHeader'
import CalculatorForm from './components/CalculatorForm'
import ResultsDashboard from './components/ResultsDashboard'
import EvolutionTable from './components/EvolutionTable'
import { runSimulation } from './lib/calculator'

function Welcome({ onStart }) {
  return (
    <section className="relative flex-1 flex items-center justify-center px-6 py-16 overflow-hidden">
      {/* Subtle architectural coordinate grid */}
      <div className="absolute inset-0 pointer-events-none hero-grid-bg opacity-60" aria-hidden="true" />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 65% 55% at 50% 45%, transparent 0%, rgb(var(--c-canvas)) 82%)',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.48, ease: NUMERA_EASE }}
          className="inline-flex justify-center mb-6"
        >
          <NumeraMark size={56} animated interactive className="text-fg" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.48, delay: 0.06, ease: NUMERA_EASE }}
          className="mb-5"
        >
          <a
            href="https://gruponumera.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 min-h-[36px] px-4 py-1.5 rounded-full border border-fg/12 bg-raised/80 text-fg-2 hover:text-fg hover:border-fg/25 label-ui transition-[background-color,border-color,color] duration-200 ease-numera"
          >
            Um app Numera
          </a>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.56, delay: 0.12, ease: NUMERA_EASE }}
          className="wordmark text-fg mb-4"
          style={{ fontSize: 'clamp(3rem, 8vw, 4.75rem)' }}
        >
          Habita
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.56, delay: 0.18, ease: NUMERA_EASE }}
          className="text-base md:text-lg font-light text-fg-2 leading-relaxed max-w-md mx-auto mb-10"
        >
          Descubra a melhor decisão financeira para o seu perfil avaliando a paridade real de
          custos entre alugar e financiar.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.24, ease: NUMERA_EASE }}
          className="flex flex-col items-center gap-3"
        >
          <button
            type="button"
            onClick={onStart}
            className="min-h-[44px] px-8 py-3 rounded-full bg-accent text-accent-on hover:bg-accent-hover text-sm font-medium inline-flex items-center justify-center gap-2 cursor-pointer transition-[background-color,transform] duration-200 ease-numera active:scale-[0.97]"
          >
            <span>Iniciar Simulação</span>
            <ArrowRight size={15} aria-hidden="true" />
          </button>
        </motion.div>
      </div>
    </section>
  )
}

function App() {
  const [showWelcome, setShowWelcome] = useState(true)
  const [results, setResults] = useState(null)
  const resultsAnchorRef = useRef(null)

  const handleCalculate = (inputs) => {
    const simulationData = runSimulation(inputs)
    setResults({
      inputs,
      financing: simulationData.financing,
      renting: simulationData.renting,
    })
    setTimeout(() => {
      if (resultsAnchorRef.current) {
        resultsAnchorRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' })
      } else {
        window.scrollBy({ top: 700, behavior: 'smooth' })
      }
    }, 100)
  }

  return (
    <div className="min-h-screen bg-canvas text-fg flex flex-col">
      <NumeraHeader onLogoClick={showWelcome ? undefined : () => setShowWelcome(true)} />

      <AnimatePresence mode="wait">
        {showWelcome ? (
          <motion.div
            key="welcome"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.34, ease: NUMERA_EASE }}
            className="flex-1 flex flex-col"
          >
            <Welcome onStart={() => setShowWelcome(false)} />
          </motion.div>
        ) : (
          <motion.div
            key="calculator"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.38, ease: NUMERA_EASE }}
            className="flex-1 flex flex-col"
          >
            <div className="max-w-[1200px] mx-auto w-full px-4 sm:px-6 pt-10 md:pt-14 pb-24 flex-1">
              <header className="text-center mb-10 md:mb-12 max-w-2xl mx-auto">
                <span className="label-ui text-fg-3 block mb-3">Simulador Patrimonial</span>
                <h1 className="text-3xl sm:text-5xl font-light mb-4 tracking-tight leading-tight text-fg">
                  Alugar vs <span className="font-medium">Financiar</span>
                </h1>
                <p className="text-fg-2 text-base md:text-lg font-light leading-relaxed">
                  Descubra a melhor decisão financeira para o seu perfil avaliando a paridade real
                  de custos mês a mês.
                </p>
              </header>

              <main className="max-w-5xl mx-auto">
                <CalculatorForm onCalculate={handleCalculate} />

                <div ref={resultsAnchorRef} className="scroll-mt-20">
                  <AnimatePresence>
                    {results && (
                      <motion.div
                        key="results-container"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3, ease: NUMERA_EASE }}
                      >
                        <ResultsDashboard results={results} />
                        <EvolutionTable results={results} />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </main>
            </div>

            <footer className="border-t border-fg/10 py-6 px-4 sm:px-6">
              <div className="max-w-[1200px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-fg-3">
                <span>Habita · Um app Numera</span>
                <a
                  href="https://gruponumera.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-fg-3 hover:text-fg transition-colors duration-200 ease-numera"
                >
                  gruponumera.com
                </a>
              </div>
            </footer>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default App
