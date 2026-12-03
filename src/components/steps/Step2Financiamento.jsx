import { motion } from 'framer-motion'
import CurrencyInput from 'react-currency-input-field'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { NUMERA_EASE } from '../../constants/motion'

const DOWN_PCT_PRESETS = [
  { label: '10%', pct: 0.1 },
  { label: '20%', pct: 0.2 },
  { label: '30%', pct: 0.3 },
  { label: '50%', pct: 0.5 },
]

const TERM_PRESETS = [
  { label: '15 anos', months: 180 },
  { label: '20 anos', months: 240 },
  { label: '30 anos', months: 360 },
  { label: '35 anos', months: 420 },
]

export default function Step2Financiamento({ data, onUpdate, onNext, onBack }) {
  const propertyVal = Number(data.propertyValue) || 0
  const downVal = Number(data.downPayment) || 0
  const isValid = downVal >= 0 && downVal < propertyVal && Number(data.termMonths) >= 12

  return (
    <div className="flex-1 flex flex-col items-center justify-start md:justify-center px-4 sm:px-6 py-8 md:py-12">
      <div className="w-full max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.44, ease: NUMERA_EASE }}
          className="mb-6 md:mb-8"
        >
          <p className="label-ui text-fg-3 mb-2.5">Passo 2 de 4</p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-light text-fg mb-2.5 leading-tight tracking-[-0.02em] max-w-[26ch] text-balance">
            Como será o <span className="font-semibold">financiamento</span>?
          </h2>
          <p className="text-sm font-light text-fg-2 leading-relaxed max-w-[52ch] text-pretty">
            Defina o sistema de amortização, a entrada, os custos de cartório e o prazo para calcularmos o custo total da dívida.
          </p>
        </motion.div>

        {/* Toggle SAC / PRICE */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.06, ease: NUMERA_EASE }}
          className="flex gap-1 p-1 rounded-field bg-sunken border border-fg/10 mb-5"
          role="radiogroup"
          aria-label="Sistema de amortização"
        >
          {[
            { id: 'SAC', label: 'SAC (parcelas decrescentes)' },
            { id: 'PRICE', label: 'PRICE (parcelas fixas)' },
          ].map((opt) => {
            const active = data.method === opt.id
            return (
              <button
                key={opt.id}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => onUpdate('method', opt.id)}
                className={`relative flex-1 min-h-[44px] px-3 rounded-icon text-xs font-medium cursor-pointer transition-colors duration-200 ease-numera ${
                  active ? 'text-accent-on' : 'text-fg-2 hover:text-fg'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="habita-method-pill"
                    transition={{ duration: 0.28, ease: NUMERA_EASE }}
                    className="absolute inset-0 rounded-icon bg-accent"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{opt.label}</span>
              </button>
            )
          })}
        </motion.div>

        {/* Entrada Direta */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.44, delay: 0.1, ease: NUMERA_EASE }}
          className="mb-4"
        >
          <div className="glass-2 rounded-card p-4 sm:p-5 flex items-center gap-3.5 border-fg/12">
            <div className="flex items-center justify-center w-10 h-10 rounded-icon border bg-positive/12 border-positive/30 text-positive-fg shrink-0">
              <span className="text-sm font-semibold">R$</span>
            </div>
            <div className="flex-1 min-w-0">
              <label htmlFor="downPayment" className="label-ui text-fg-3 block">
                Entrada direta
              </label>
              <CurrencyInput
                id="downPayment"
                name="downPayment"
                placeholder="80.000"
                value={data.downPayment}
                decimalsLimit={0}
                groupSeparator="."
                decimalSeparator=","
                onValueChange={(value) => onUpdate('downPayment', value ? Number(value) : 0)}
                className="w-full min-h-[44px] bg-transparent text-2xl sm:text-3xl font-light text-fg num outline-none placeholder:text-fg-4 tracking-[-0.02em]"
              />
            </div>
            {propertyVal > 0 && (
              <span className="rounded-tag bg-sunken border border-fg/10 px-2.5 py-1 text-xs font-medium text-fg-2 num shrink-0">
                {Math.round((downVal / propertyVal) * 100)}%
              </span>
            )}
          </div>

          <div className="flex flex-wrap gap-2 mt-3">
            {DOWN_PCT_PRESETS.map((p) => {
              const presetVal = Math.round(propertyVal * p.pct)
              const active = downVal === presetVal
              return (
                <button
                  key={p.label}
                  type="button"
                  onClick={() => onUpdate('downPayment', presetVal)}
                  className={`min-h-[44px] px-4 rounded-full text-xs font-medium num border cursor-pointer transition-[background-color,border-color,color,transform] duration-200 ease-numera active:scale-[0.98] ${
                    active
                      ? 'bg-accent text-accent-on border-accent'
                      : 'bg-raised text-fg-2 border-fg/10 hover:text-fg hover:border-fg/20'
                  }`}
                >
                  {p.label}
                </button>
              )
            })}
          </div>
        </motion.div>

        {/* Custos Extras & Prazo */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.44, delay: 0.16, ease: NUMERA_EASE }}
          className="glass-2 rounded-card p-4 sm:p-5 space-y-4 mb-8"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <label htmlFor="additionalCosts" className="label-ui text-fg-3">
                  ITBI e cartório
                </label>
                <span className="rounded-tag bg-sunken border border-fg/10 px-2 py-0.5 text-[11px] font-medium text-fg-2 num">
                  ~4%
                </span>
              </div>
              <CurrencyInput
                id="additionalCosts"
                name="additionalCosts"
                placeholder="R$ 16.000"
                value={data.additionalCosts}
                decimalsLimit={0}
                prefix="R$ "
                groupSeparator="."
                decimalSeparator=","
                onValueChange={(value) => onUpdate('additionalCosts', value ? Number(value) : 0)}
                className="w-full min-h-[44px] rounded-field border border-fg/12 bg-sunken/55 px-3.5 py-2 text-base text-fg num outline-none focus:border-fg/40 transition-[border-color] duration-200 ease-numera"
              />
            </div>

            <div>
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <label htmlFor="termMonths" className="label-ui text-fg-3">
                  Prazo (meses)
                </label>
                <span className="rounded-tag bg-sunken border border-fg/10 px-2 py-0.5 text-[11px] font-medium text-fg-2 num">
                  {(Number(data.termMonths || 0) / 12).toFixed(1).replace('.0', '')} anos
                </span>
              </div>
              <input
                id="termMonths"
                type="number"
                min="12"
                max="600"
                value={data.termMonths}
                onChange={(e) => onUpdate('termMonths', e.target.value)}
                className="w-full min-h-[44px] rounded-field border border-fg/12 bg-sunken/55 px-3.5 py-2 text-base text-fg num outline-none focus:border-fg/40 transition-[border-color] duration-200 ease-numera"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {TERM_PRESETS.map((t) => {
              const active = Number(data.termMonths) === t.months
              return (
                <button
                  key={t.months}
                  type="button"
                  onClick={() => onUpdate('termMonths', t.months)}
                  className={`min-h-[44px] px-3.5 rounded-full text-xs font-medium num border cursor-pointer transition-[background-color,border-color,color,transform] duration-200 ease-numera active:scale-[0.98] ${
                    active
                      ? 'bg-accent text-accent-on border-accent'
                      : 'bg-raised text-fg-2 border-fg/10 hover:text-fg hover:border-fg/20'
                  }`}
                >
                  {t.label}
                </button>
              )
            })}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.44, delay: 0.22, ease: NUMERA_EASE }}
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
            type="button"
            onClick={onNext}
            disabled={!isValid}
            className="flex-1 min-h-[48px] px-6 rounded-full bg-accent text-accent-on hover:bg-accent-hover disabled:opacity-40 disabled:cursor-not-allowed inline-flex items-center justify-center gap-2 text-sm font-medium cursor-pointer transition-[background-color,transform,opacity] duration-200 ease-numera active:scale-[0.98]"
          >
            Ajustar taxas e rendimento
            <ArrowRight size={16} />
          </button>
        </motion.div>
      </div>
    </div>
  )
}
