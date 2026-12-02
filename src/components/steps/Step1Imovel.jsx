import { motion } from 'framer-motion'
import CurrencyInput from 'react-currency-input-field'
import { ArrowLeft, ArrowRight, Check, Minus } from 'lucide-react'
import { NUMERA_EASE } from '../../constants/motion'

const PROPERTY_PRESETS = [
  { label: 'R$ 250K', value: 250_000 },
  { label: 'R$ 400K', value: 400_000 },
  { label: 'R$ 650K', value: 650_000 },
  { label: 'R$ 1M', value: 1_000_000 },
  { label: 'R$ 1,5M', value: 1_500_000 },
]

export default function Step1Imovel({ data, onPropertyChange, onUpdate, onNext, onBack }) {
  const isValid = Number(data.propertyValue) >= 50_000 && Number(data.rentValue) > 0

  return (
    <div className="flex-1 flex flex-col items-center justify-start md:justify-center px-4 sm:px-6 py-8 md:py-12">
      <div className="w-full max-w-xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.44, ease: NUMERA_EASE }}
          className="mb-6 md:mb-8"
        >
          <p className="label-ui text-fg-3 mb-2.5">Passo 1 de 4</p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-light text-fg mb-2.5 leading-tight tracking-[-0.02em]">
            Qual o valor do <span className="font-semibold">imóvel</span>?
          </h2>
          <p className="text-sm font-light text-fg-2 leading-relaxed">
            Informe o preço do imóvel à vista e o aluguel equivalente para comparar os dois caminhos.
          </p>
        </motion.div>

        {/* Valor à vista */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.44, delay: 0.08, ease: NUMERA_EASE }}
          className="mb-4"
        >
          <div
            className={`glass-2 rounded-card p-4 sm:p-5 flex items-center gap-3.5 transition-[border-color,background-color] duration-200 ease-numera ${
              isValid ? 'border-fg/22' : 'border-fg/10'
            }`}
          >
            <div
              className={`flex items-center justify-center w-10 h-10 rounded-icon border shrink-0 transition-[background-color,border-color,color] duration-200 ease-numera ${
                Number(data.propertyValue) >= 50_000
                  ? 'bg-positive/12 border-positive/30 text-positive-fg'
                  : 'bg-sunken border-fg/10 text-fg-3'
              }`}
            >
              <span className="text-sm font-semibold">R$</span>
            </div>

            <CurrencyInput
              id="propertyValue"
              name="propertyValue"
              placeholder="400.000"
              value={data.propertyValue}
              decimalsLimit={0}
              groupSeparator="."
              decimalSeparator=","
              onValueChange={(val) => onPropertyChange(val ? Number(val) : 0)}
              aria-label="Valor do imóvel à vista em reais"
              className="flex-1 min-w-0 min-h-[44px] bg-transparent text-2xl sm:text-3xl font-light text-fg num outline-none placeholder:text-fg-4 tracking-[-0.02em]"
            />

            {Number(data.propertyValue) >= 50_000 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.75 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.24, ease: NUMERA_EASE }}
                className="w-2 h-2 rounded-full bg-positive shrink-0"
                aria-hidden="true"
              />
            )}
          </div>
        </motion.div>

        {/* Presets */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.44, delay: 0.12, ease: NUMERA_EASE }}
          className="mb-6 flex flex-wrap gap-2"
        >
          {PROPERTY_PRESETS.map((preset) => {
            const active = Number(data.propertyValue) === preset.value
            return (
              <button
                key={preset.value}
                type="button"
                onClick={() => onPropertyChange(preset.value)}
                className={`min-h-[44px] px-4 rounded-full text-xs font-medium num border cursor-pointer transition-[background-color,border-color,color,transform] duration-200 ease-numera active:scale-[0.98] ${
                  active
                    ? 'bg-accent text-accent-on border-accent'
                    : 'bg-raised text-fg-2 border-fg/10 hover:text-fg hover:border-fg/20'
                }`}
              >
                {preset.label}
              </button>
            )
          })}
        </motion.div>

        {/* Aluguel e Condomínio */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.44, delay: 0.16, ease: NUMERA_EASE }}
          className="glass-2 rounded-card p-4 sm:p-5 space-y-4 mb-8"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <label htmlFor="rentValue" className="label-ui text-fg-3">
                  Aluguel mensal
                </label>
                <span className="rounded-tag bg-sunken border border-fg/10 px-2 py-0.5 text-[11px] font-medium text-fg-2 num">
                  0,5%
                </span>
              </div>
              <CurrencyInput
                id="rentValue"
                name="rentValue"
                placeholder="R$ 2.000"
                value={data.rentValue}
                decimalsLimit={0}
                prefix="R$ "
                groupSeparator="."
                decimalSeparator=","
                onValueChange={(value) => onUpdate('rentValue', value ? Number(value) : 0)}
                className="w-full min-h-[44px] rounded-field border border-fg/12 bg-sunken/55 px-3.5 py-2 text-base text-fg num outline-none focus:border-fg/40 transition-[border-color] duration-200 ease-numera"
              />
            </div>

            <div>
              <label htmlFor="condoValue" className="label-ui text-fg-3 block mb-1.5">
                Condomínio mensal
              </label>
              <CurrencyInput
                id="condoValue"
                name="condoValue"
                placeholder="R$ 0"
                value={data.condoValue}
                decimalsLimit={0}
                prefix="R$ "
                groupSeparator="."
                decimalSeparator=","
                onValueChange={(value) => onUpdate('condoValue', value ? Number(value) : 0)}
                className="w-full min-h-[44px] rounded-field border border-fg/12 bg-sunken/55 px-3.5 py-2 text-base text-fg num outline-none focus:border-fg/40 transition-[border-color] duration-200 ease-numera"
              />
            </div>
          </div>

          <button
            type="button"
            role="switch"
            aria-checked={data.condoIncluded}
            onClick={() => onUpdate('condoIncluded', !data.condoIncluded)}
            className="w-full min-h-[44px] flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-field bg-sunken/45 border border-fg/10 hover:bg-sunken/75 transition-[background-color,border-color] duration-200 ease-numera cursor-pointer"
          >
            <span className="text-sm text-fg-2 font-normal text-left">
              Condomínio já incluso no aluguel
            </span>
            <span
              aria-hidden="true"
              className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full border p-0.5 transition-[background-color,border-color] duration-200 ease-numera ${
                data.condoIncluded ? 'border-accent bg-accent' : 'border-fg/20 bg-sunken'
              }`}
            >
              <span
                className={`inline-flex h-[22px] w-[22px] items-center justify-center rounded-full transition-[transform,background-color,color] duration-200 ease-numera ${
                  data.condoIncluded
                    ? 'translate-x-5 bg-accent-on text-accent'
                    : 'translate-x-0 bg-fg-2 text-sunken'
                }`}
              >
                {data.condoIncluded ? <Check size={12} strokeWidth={2.2} /> : <Minus size={11} strokeWidth={2.2} />}
              </span>
            </span>
          </button>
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
            Próximo
            <ArrowRight size={16} />
          </button>
        </motion.div>
      </div>
    </div>
  )
}
