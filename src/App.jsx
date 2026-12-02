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

const pageVariants = {
  enter: (direction) => ({
    opacity: 0,
    x: direction > 0 ? 32 : -32,
  }),
  center: {
    opacity: 1,
    x: 0,
  },
  exit: (direction) => ({
    opacity: 0,
    x: direction < 0 ? 32 : -32,
  }),
}

const pageTransition = {
  duration: 0.34,
  ease: NUMERA_EASE,
}

function Welcome({ onStart }) {
  return (
    <section className="relative flex-1 flex items-center justify-center px-6 py-16 overflow-hidden bg-canvas">
      <div className="hero-grid-bg" aria-hidden="true" />

      <div className="relative z-10 w-full max-w-xl mx-auto text-center flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: NUMERA_EASE }}
          className="mb-6 flex justify-center"
        >
          <NumeraMark size={52} animated interactive className="text-fg" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08, ease: NUMERA_EASE }}
          className="label-ui text-fg-3 mb-3"
        >
          Calculadora Imobiliária
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.52, delay: 0.14, ease: NUMERA_EASE }}
          className="wordmark text-fg mb-4"
          style={{ fontSize: 'clamp(3rem, 8vw, 4.75rem)' }}
        >
          Habita
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.52, delay: 0.2, ease: NUMERA_EASE }}
          className="text-base md:text-lg font-light text-fg-2 leading-relaxed max-w-md mx-auto mb-10"
        >
          Descubra a melhor decisão financeira para o seu perfil avaliando a paridade real de
          custos entre alugar e financiar.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.48, delay: 0.26, ease: NUMERA_EASE }}
        >
          <button
            type="button"
            onClick={onStart}
            className="min-h-[48px] px-8 rounded-full bg-accent text-accent-on hover:bg-accent-hover inline-flex items-center justify-center gap-2.5 text-sm font-medium cursor-pointer transition-[background-color,transform] duration-200 ease-numera active:scale-[0.98]"
          >
            <span>Começar</span>
            <ArrowRight size={16} aria-hidden="true" />
          </button>
        </motion.div>
      </div>
    </section>
  )
}

function App() {
  const [showWelcome, setShowWelcome] = useState(true)
  const [direction, setDirection] = useState(1)
  const [results, setResults] = useState(null)
  const resultsAnchorRef = useRef(null)

  const openSimulator = () => {
    setDirection(1)
    setShowWelcome(false)
  }

  const backToWelcome = () => {
    setDirection(-1)
    setShowWelcome(true)
  }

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
    <div className="min-h-screen bg-canvas text-fg flex flex-col overflow-x-hidden">
      <NumeraHeader onLogoClick={showWelcome ? undefined : backToWelcome} />

      <AnimatePresence mode="wait" custom={direction}>
        {showWelcome ? (
          <motion.div
            key="welcome"
            custom={direction}
            variants={pageVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={pageTransition}
            className="flex-1 flex flex-col"
          >
            <Welcome onStart={openSimulator} />
          </motion.div>
        ) : (
          <motion.div
            key="calculator"
            custom={direction}
            variants={pageVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={pageTransition}
            className="flex-1 flex flex-col"
          >
            <div className="max-w-[1120px] mx-auto w-full px-4 sm:px-6 pt-10 md:pt-14 pb-24 flex-1">
              <motion.header
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.44, ease: NUMERA_EASE }}
                className="text-center mb-10 md:mb-12 max-w-2xl mx-auto"
              >
                <span className="label-ui text-fg-3 block mb-3">Calculadora Imobiliária</span>
                <h1 className="text-3xl sm:text-5xl font-light mb-4 tracking-tight leading-tight text-fg">
                  Alugar vs <span className="font-medium">Financiar</span>
                </h1>
                <p className="text-fg-2 text-base md:text-lg font-light leading-relaxed">
                  Descubra a melhor decisão financeira para o seu perfil avaliando a paridade real
                  de custos mês a mês.
                </p>
              </motion.header>

              <main className="max-w-5xl mx-auto">
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.44, delay: 0.08, ease: NUMERA_EASE }}
                >
                  <CalculatorForm onCalculate={handleCalculate} />
                </motion.div>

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
          </motion.div>
        )}
      </AnimatePresence>

      <footer className="border-t border-fg/10 py-5 px-4 sm:px-6 bg-canvas">
        <div className="max-w-[1120px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-fg-3">
          <span>Habita · Por Numera</span>
          <a
            href="https://gruponumera.com"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-[11px] text-fg-3 hover:text-fg transition-colors duration-200 ease-numera"
          >
            gruponumera.com
          </a>
        </div>
      </footer>
    </div>
  )
}

export default App
