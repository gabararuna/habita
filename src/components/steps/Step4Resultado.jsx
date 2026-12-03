import { motion } from 'framer-motion'
import { ArrowLeft, RotateCcw } from 'lucide-react'
import { NUMERA_EASE } from '../../constants/motion'
import ResultsDashboard from '../ResultsDashboard'
import EvolutionTable from '../EvolutionTable'

export default function Step4Resultado({ results, onBack, onReset }) {
  return (
    <div className="max-w-5xl mx-auto w-full px-4 sm:px-6 pt-8 md:pt-12 pb-20">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.44, ease: NUMERA_EASE }}
        className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6"
      >
        <div>
          <p className="label-ui text-fg-3 mb-2">Passo 4 de 4</p>
          <h2 className="text-2xl sm:text-3xl font-light text-fg tracking-[-0.02em] max-w-[26ch] text-balance">
            Alugar ou <span className="font-semibold">financiar</span>?
          </h2>
        </div>

        <div className="flex items-center gap-2.5 self-start sm:self-auto">
          <button
            type="button"
            onClick={onBack}
            className="min-h-[44px] px-4 rounded-full border border-fg/12 bg-raised text-fg-2 hover:text-fg hover:bg-sunken inline-flex items-center gap-2 text-xs font-medium cursor-pointer transition-[background-color,border-color,color] duration-200 ease-numera"
          >
            <ArrowLeft size={14} aria-hidden="true" />
            Ajustar taxas
          </button>
          <button
            type="button"
            onClick={onReset}
            className="min-h-[44px] px-4 rounded-full bg-accent text-accent-on hover:bg-accent-hover inline-flex items-center gap-2 text-xs font-medium cursor-pointer transition-[background-color,transform] duration-200 ease-numera active:scale-[0.98]"
          >
            <RotateCcw size={14} aria-hidden="true" />
            Simular outro imóvel
          </button>
        </div>
      </motion.div>

      <ResultsDashboard results={results} />
      <EvolutionTable results={results} />
    </div>
  )
}
