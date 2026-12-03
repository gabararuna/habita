import { motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Info } from 'lucide-react'
import { NUMERA_EASE } from '../../constants/motion'

export default function Step3Taxas({ data, onUpdate, onSubmit, onBack }) {
  const inputClass =
    'w-full min-h-[44px] rounded-field border border-fg/12 bg-sunken/55 px-3.5 py-2 text-base font-normal text-fg num outline-none focus:border-fg/40 focus:bg-sunken/85 transition-[border-color,background-color] duration-200 ease-numera mt-1.5'

  return (
    <div className="flex-1 flex flex-col items-center justify-start md:justify-center px-4 sm:px-6 py-8 md:py-12">
      <form
        onSubmit={(e) => {
          e.preventDefault()
          onSubmit()
        }}
        className="w-full max-w-2xl mx-auto"
      >
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.44, ease: NUMERA_EASE }}
          className="mb-6 md:mb-8"
        >
          <p className="label-ui text-fg-3 mb-2.5">Passo 3 de 4</p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-light text-fg mb-2.5 leading-tight tracking-[-0.02em] max-w-[26ch] text-balance">
            Quais as <span className="font-semibold">taxas</span> do cenário?
          </h2>
          <p className="text-sm font-light text-fg-2 leading-relaxed max-w-[52ch] text-pretty">
            Os valores iniciais refletem médias dos últimos 5 anos. Ajuste os juros do banco e o rendimento da sua carteira.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.44, delay: 0.08, ease: NUMERA_EASE }}
          className="glass-2 rounded-card p-5 space-y-4 mb-5"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="annualInterestRate" className="label-ui text-fg-3">
                  Juros financ. (% a.a.)
                </label>
                <span className="rounded-tag bg-sunken border border-fg/10 px-2 py-0.5 text-[11px] font-medium text-fg-2 num">
                  SBPE 5A
                </span>
              </div>
              <input
                id="annualInterestRate"
                type="number"
                step="0.01"
                value={data.annualInterestRate}
                onChange={(e) => onUpdate('annualInterestRate', e.target.value)}
                className={inputClass}
              />
            </div>

            <div>
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="annualInvestmentRate" className="label-ui text-fg-3">
                  Carteira (% a.a.)
                </label>
                <span className="rounded-tag bg-sunken border border-fg/10 px-2 py-0.5 text-[11px] font-medium text-fg-2 num">
                  Selic 5A
                </span>
              </div>
              <input
                id="annualInvestmentRate"
                type="number"
                step="0.01"
                value={data.annualInvestmentRate}
                onChange={(e) => onUpdate('annualInvestmentRate', e.target.value)}
                className={inputClass}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-fg/8">
            <div>
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="annualAppreciation" className="label-ui text-fg-3">
                  Valorização (% a.a.)
                </label>
                <span className="rounded-tag bg-sunken border border-fg/10 px-2 py-0.5 text-[11px] font-medium text-fg-2 num">
                  FipeZAP 5A
                </span>
              </div>
              <input
                id="annualAppreciation"
                type="number"
                step="0.01"
                value={data.annualAppreciation}
                onChange={(e) => onUpdate('annualAppreciation', e.target.value)}
                className={inputClass}
              />
            </div>

            <div>
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="annualInflation" className="label-ui text-fg-3">
                  Reajuste aluguel (% a.a.)
                </label>
                <span className="rounded-tag bg-sunken border border-fg/10 px-2 py-0.5 text-[11px] font-medium text-fg-2 num">
                  IGP-M 5A
                </span>
              </div>
              <input
                id="annualInflation"
                type="number"
                step="0.01"
                value={data.annualInflation}
                onChange={(e) => onUpdate('annualInflation', e.target.value)}
                className={inputClass}
              />
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.44, delay: 0.14, ease: NUMERA_EASE }}
          className="glass-1 rounded-field p-4 flex gap-3 items-start mb-8"
        >
          <Info size={16} className="shrink-0 mt-0.5 text-info-fg" aria-hidden="true" />
          <p className="text-xs text-fg-2 font-light leading-relaxed">
            Quem aluga investe a entrada, os custos de cartório e a diferença mensal sempre que a parcela do financiamento for maior que o aluguel.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.44, delay: 0.2, ease: NUMERA_EASE }}
          className="flex gap-3"
        >
          <button
            type="button"
            onClick={onBack}
            className="min-h-[48px] px-5 rounded-full border border-fg/12 bg-raised text-fg-2 hover:text-fg hover:bg-sunken inline-flex items-center justify-center gap-2 text-sm font-normal cursor-pointer transition-[background-color,border-color,color,transform] duration-200 ease-numera active:scale-[0.98]"
          >
            <ArrowLeft size={16} />
            Voltar
          </button>
          <button
            type="submit"
            className="flex-1 min-h-[48px] px-6 rounded-full bg-accent text-accent-on hover:bg-accent-hover inline-flex items-center justify-center gap-2 text-sm font-medium cursor-pointer transition-[background-color,transform] duration-200 ease-numera active:scale-[0.98]"
          >
            Comparar financiar vs alugar
            <ArrowRight size={16} />
          </button>
        </motion.div>
      </form>
    </div>
  )
}
