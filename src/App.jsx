import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { NUMERA_EASE } from './constants/motion'
import NumeraHeader from './components/NumeraHeader'
import Welcome from './components/steps/Welcome'
import Step1Imovel from './components/steps/Step1Imovel'
import Step2Financiamento from './components/steps/Step2Financiamento'
import Step3Taxas from './components/steps/Step3Taxas'
import Step4Resultado from './components/steps/Step4Resultado'
import { runSimulation } from './lib/calculator'

const TOTAL_STEPS = 4
const STEP_LABELS = ['Imóvel', 'Financiamento', 'Taxas', 'Resultado']

const pageVariants = {
  enter: (direction) => ({
    opacity: 0,
    x: direction > 0 ? 28 : -28,
    scale: 0.992,
  }),
  center: {
    opacity: 1,
    x: 0,
    scale: 1,
  },
  exit: (direction) => ({
    opacity: 0,
    x: direction < 0 ? 28 : -28,
    scale: 0.992,
  }),
}

const pageTransition = {
  duration: 0.36,
  ease: NUMERA_EASE,
}

const INITIAL_DATA = {
  method: 'SAC',
  propertyValue: 400000,
  rentValue: 2000,
  condoValue: 0,
  condoIncluded: false,
  downPayment: 80000,
  additionalCosts: 16000,
  annualAppreciation: 6.04,
  annualInflation: 5.11,
  annualInterestRate: 10.5,
  annualInvestmentRate: 12.35,
  termMonths: 420,
}

export default function App() {
  const [step, setStep] = useState(0) // 0 = welcome, 1-4 = steps
  const [direction, setDirection] = useState(1)
  const [data, setData] = useState(INITIAL_DATA)
  const [results, setResults] = useState(null)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [step])

  const goTo = (nextStep) => {
    setDirection(nextStep > step ? 1 : -1)
    setStep(nextStep)
  }

  const updateField = (key, value) => {
    setData((prev) => ({ ...prev, [key]: value }))
  }

  const updatePropertyValue = (numericValue) => {
    setData((prev) => ({
      ...prev,
      propertyValue: numericValue,
      rentValue: Math.round(numericValue * 0.005),
      downPayment: Math.round(numericValue * 0.2),
      additionalCosts: Math.round(numericValue * 0.04),
    }))
  }

  const handleCalculate = () => {
    const simulationData = runSimulation({
      method: data.method,
      propertyValue: Number(data.propertyValue),
      rentValue: Number(data.rentValue),
      condoValue: Number(data.condoValue),
      condoIncluded: Boolean(data.condoIncluded),
      additionalCosts: Number(data.additionalCosts),
      annualAppreciation: Number(data.annualAppreciation) / 100,
      annualInflation: Number(data.annualInflation) / 100,
      downPayment: Number(data.downPayment),
      termMonths: Number(data.termMonths),
      annualInterestRate: Number(data.annualInterestRate) / 100,
      annualInvestmentRate: Number(data.annualInvestmentRate) / 100,
    })

    setResults({
      inputs: {
        ...data,
        termMonths: Number(data.termMonths),
        downPayment: Number(data.downPayment),
        additionalCosts: Number(data.additionalCosts),
      },
      financing: simulationData.financing,
      renting: simulationData.renting,
    })
    goTo(4)
  }

  const handleReset = () => {
    setData(INITIAL_DATA)
    setResults(null)
    goTo(1)
  }

  const stepLabel = step > 0 ? STEP_LABELS[step - 1] : ''

  const steps = [
    <Welcome key="welcome" onStart={() => goTo(1)} />,
    <Step1Imovel
      key="step1"
      data={data}
      onPropertyChange={updatePropertyValue}
      onUpdate={updateField}
      onNext={() => goTo(2)}
      onBack={() => goTo(0)}
    />,
    <Step2Financiamento
      key="step2"
      data={data}
      onUpdate={updateField}
      onNext={() => goTo(3)}
      onBack={() => goTo(1)}
    />,
    <Step3Taxas
      key="step3"
      data={data}
      onUpdate={updateField}
      onSubmit={handleCalculate}
      onBack={() => goTo(2)}
    />,
    <Step4Resultado
      key="step4"
      results={results}
      onBack={() => goTo(3)}
      onReset={handleReset}
    />,
  ]

  return (
    <div className="min-h-screen bg-canvas text-fg flex flex-col overflow-x-hidden">
      <NumeraHeader
        step={step}
        totalSteps={TOTAL_STEPS}
        stepLabel={stepLabel}
        onLogoClick={() => goTo(0)}
      />

      <main className="flex-1 flex flex-col">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={step}
            custom={direction}
            variants={pageVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={pageTransition}
            className="flex-1 flex flex-col w-full"
          >
            {steps[step]}
          </motion.div>
        </AnimatePresence>
      </main>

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
