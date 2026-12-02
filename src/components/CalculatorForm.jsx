import { useState } from 'react'
import CurrencyInput from 'react-currency-input-field'
import { motion } from 'framer-motion'
import { ArrowRight, Check, Minus } from 'lucide-react'
import { NUMERA_EASE } from '../constants/motion'
import { StatusDot } from './BrandMarks'

export default function CalculatorForm({ onCalculate }) {
  const [method, setMethod] = useState('SAC')
  const [propertyValue, setPropertyValue] = useState(400000)
  const [rentValue, setRentValue] = useState(2000) // 0.5% default of 400.000
  const [condoValue, setCondoValue] = useState(0)
  const [condoIncluded, setCondoIncluded] = useState(false)
  const [downPayment, setDownPayment] = useState(80000)
  const [additionalCosts, setAdditionalCosts] = useState(16000) // 4% default of 400.000

  const [annualAppreciation, setAnnualAppreciation] = useState(6.04) // FipeZAP Média 5 Anos
  const [annualInflation, setAnnualInflation] = useState(5.11) // IGP-M Média 5 Anos
  const [annualInterestRate, setAnnualInterestRate] = useState(10.50) // Financiamento Média 5 Anos
  const [annualInvestmentRate, setAnnualInvestmentRate] = useState(12.35) // Selic Média 5 Anos

  const [termMonths, setTermMonths] = useState(420)

  const handlePropertyChange = (value) => {
    const numericValue = value ? Number(value) : 0
    setPropertyValue(numericValue)
    setRentValue(numericValue * 0.005)
    setAdditionalCosts(numericValue * 0.05)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    onCalculate({
      method,
      propertyValue: Number(propertyValue),
      rentValue: Number(rentValue),
      condoValue: Number(condoValue),
      condoIncluded,
      additionalCosts: Number(additionalCosts),
      annualAppreciation: Number(annualAppreciation) / 100,
      annualInflation: Number(annualInflation) / 100,
      downPayment: Number(downPayment),
      termMonths: Number(termMonths),
      annualInterestRate: Number(annualInterestRate) / 100,
      annualInvestmentRate: Number(annualInvestmentRate) / 100,
    })
  }

  const inputClass =
    'w-full min-h-[44px] rounded-field border border-fg/12 bg-sunken/55 px-3.5 py-2.5 text-base font-normal text-fg num outline-none focus:border-fg/45 focus:bg-sunken/85 transition-[border-color,background-color] duration-200 ease-numera mt-1.5'
  const labelRowClass = 'flex items-center justify-between gap-2'
  const labelTextClass = 'label-ui text-fg-3'
  const hintTagClass =
    'rounded-tag bg-sunken border border-fg/10 px-2 py-0.5 text-[11px] font-medium text-fg-2 num shrink-0'

  return (
    <motion.form
      onSubmit={handleSubmit}
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.48, ease: NUMERA_EASE }}
      className="glass-2 rounded-card p-6 md:p-8"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
        {/* Coluna Esquerda — Imóvel & Aluguel */}
        <div className="flex flex-col space-y-5">
          <div className="border-b border-fg/10 pb-3.5 flex items-center justify-between">
            <h2 className="text-lg font-medium text-fg tracking-tight flex items-center gap-2.5">
              <StatusDot tone="positive" label="Imóvel & Aluguel" />
            </h2>
            <span className="label-ui text-fg-3">Parâmetros base</span>
          </div>

          <div>
            <div className={labelRowClass}>
              <label htmlFor="propertyValue" className={labelTextClass}>
                Valor do Imóvel à Vista (R$)
              </label>
            </div>
            <CurrencyInput
              id="propertyValue"
              name="propertyValue"
              placeholder="R$ 400.000"
              value={propertyValue}
              decimalsLimit={0}
              prefix="R$ "
              groupSeparator="."
              decimalSeparator=","
              onValueChange={handlePropertyChange}
              className={inputClass}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <div className={labelRowClass}>
                <label htmlFor="rentValue" className={labelTextClass}>
                  Aluguel Mensal (R$)
                </label>
                <span className={hintTagClass} title="Auto-calculado usando 0,5%">
                  0,5% Imóvel
                </span>
              </div>
              <CurrencyInput
                id="rentValue"
                name="rentValue"
                placeholder="R$ 2.000"
                value={rentValue}
                decimalsLimit={0}
                prefix="R$ "
                groupSeparator="."
                decimalSeparator=","
                onValueChange={(value) => setRentValue(value || 0)}
                className={inputClass}
              />
            </div>

            <div>
              <div className={labelRowClass}>
                <label htmlFor="condoValue" className={labelTextClass}>
                  Condomínio Mensal (R$)
                </label>
              </div>
              <CurrencyInput
                id="condoValue"
                name="condoValue"
                placeholder="R$ 0"
                value={condoValue}
                decimalsLimit={0}
                prefix="R$ "
                groupSeparator="."
                decimalSeparator=","
                onValueChange={(value) => setCondoValue(value || 0)}
                className={inputClass}
              />
            </div>
          </div>

          {/* Toggle switch Numera v1 */}
          <button
            type="button"
            role="switch"
            aria-checked={condoIncluded}
            onClick={() => setCondoIncluded(!condoIncluded)}
            className="w-full min-h-[44px] flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-field bg-sunken/45 border border-fg/10 hover:bg-sunken/75 transition-[background-color,border-color] duration-200 ease-numera cursor-pointer group"
          >
            <span className="text-sm text-fg-2 font-normal select-none text-left group-hover:text-fg transition-colors duration-200 ease-numera">
              Condomínio já incluso no aluguel
            </span>
            <span
              aria-hidden="true"
              className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full border p-0.5 transition-[background-color,border-color] duration-200 ease-numera ${
                condoIncluded
                  ? 'border-accent bg-accent'
                  : 'border-fg/20 bg-sunken'
              }`}
            >
              <span
                className={`inline-flex h-[22px] w-[22px] items-center justify-center rounded-full transition-[transform,background-color,color] duration-200 ease-numera ${
                  condoIncluded
                    ? 'translate-x-5 bg-accent-on text-accent'
                    : 'translate-x-0 bg-fg-2 text-sunken'
                }`}
              >
                {condoIncluded ? <Check size={12} strokeWidth={2.2} /> : <Minus size={11} strokeWidth={2.2} />}
              </span>
            </span>
          </button>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <div className={labelRowClass}>
                <label htmlFor="annualAppreciation" className={labelTextClass}>
                  Valorização (% a.a.)
                </label>
                <span className={hintTagClass} title="Índice FipeZAP Média 5 Anos">
                  FipeZAP 5A
                </span>
              </div>
              <input
                id="annualAppreciation"
                type="number"
                step="0.01"
                className={inputClass}
                value={annualAppreciation}
                onChange={(e) => setAnnualAppreciation(e.target.value)}
              />
            </div>

            <div>
              <div className={labelRowClass}>
                <label htmlFor="annualInflation" className={labelTextClass}>
                  Inflação/Ano (%)
                </label>
                <span className={hintTagClass} title="IGP-M Média 5 Anos (5.11%)">
                  IGP-M 5A
                </span>
              </div>
              <input
                id="annualInflation"
                type="number"
                step="0.01"
                className={inputClass}
                value={annualInflation}
                onChange={(e) => setAnnualInflation(e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* Coluna Direita — Financiamento & Investimento */}
        <div className="flex flex-col space-y-5">
          <div className="border-b border-fg/10 pb-3.5 flex items-center justify-between">
            <h2 className="text-lg font-medium text-fg tracking-tight flex items-center gap-2.5">
              <StatusDot tone="info" label="Financiamento & Carteira" />
            </h2>
            <span className="label-ui text-fg-3">Crédito & Juros</span>
          </div>

          {/* Toggle SAC / PRICE com layoutId */}
          <div>
            <span className={`${labelTextClass} block mb-1.5`} id="method-group-label">
              Sistema de Amortização
            </span>
            <div
              role="radiogroup"
              aria-labelledby="method-group-label"
              className="flex items-center gap-1 bg-sunken/70 p-1 rounded-full border border-fg/10"
            >
              {[
                { id: 'SAC', label: 'Amortização SAC' },
                { id: 'PRICE', label: 'Tabela PRICE' },
              ].map((option) => {
                const active = method === option.id
                return (
                  <button
                    key={option.id}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => setMethod(option.id)}
                    className={`relative flex-1 min-h-[44px] px-3 rounded-full text-sm font-medium cursor-pointer transition-colors duration-200 ease-numera ${
                      active ? 'text-accent-on' : 'text-fg-3 hover:text-fg'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="habita-method-pill"
                        transition={{ duration: 0.28, ease: NUMERA_EASE }}
                        className="absolute inset-0 rounded-full bg-accent"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10">{option.label}</span>
                  </button>
                )
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <div className={labelRowClass}>
                <label htmlFor="downPayment" className={labelTextClass}>
                  Entrada Direta (R$)
                </label>
              </div>
              <CurrencyInput
                id="downPayment"
                name="downPayment"
                placeholder="R$ 80.000"
                value={downPayment}
                decimalsLimit={0}
                prefix="R$ "
                groupSeparator="."
                decimalSeparator=","
                onValueChange={(value) => setDownPayment(value || 0)}
                className={inputClass}
              />
            </div>

            <div>
              <div className={labelRowClass}>
                <label htmlFor="additionalCosts" className={labelTextClass}>
                  Custos Extras (R$)
                </label>
                <span className={hintTagClass} title="ITBI, Cartório, Corretor (~4%)">
                  Auto: 4%
                </span>
              </div>
              <CurrencyInput
                id="additionalCosts"
                name="additionalCosts"
                placeholder="R$ 16.000"
                value={additionalCosts}
                decimalsLimit={0}
                prefix="R$ "
                groupSeparator="."
                decimalSeparator=","
                onValueChange={(value) => setAdditionalCosts(value || 0)}
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <div className={labelRowClass}>
              <label htmlFor="termMonths" className={labelTextClass}>
                Prazo (Meses)
              </label>
              <span className={hintTagClass}>
                {(Number(termMonths || 0) / 12).toFixed(1).replace('.0', '')} anos
              </span>
            </div>
            <input
              id="termMonths"
              type="number"
              min="1"
              className={inputClass}
              value={termMonths}
              onChange={(e) => setTermMonths(e.target.value)}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <div className={labelRowClass}>
                <label htmlFor="annualInterestRate" className={labelTextClass}>
                  Taxa Financiamento (% a.a.)
                </label>
                <span className={hintTagClass} title="Média SBPE Últimos 5 Anos">
                  Mercado 5A
                </span>
              </div>
              <input
                id="annualInterestRate"
                type="number"
                step="0.01"
                className={inputClass}
                value={annualInterestRate}
                onChange={(e) => setAnnualInterestRate(e.target.value)}
              />
            </div>

            <div>
              <div className={labelRowClass}>
                <label htmlFor="annualInvestmentRate" className={labelTextClass}>
                  Rendimento Carteira (% a.a.)
                </label>
                <span className={hintTagClass} title="Selic / CDI Média 5 Anos">
                  Selic 5A
                </span>
              </div>
              <input
                id="annualInvestmentRate"
                type="number"
                step="0.01"
                className={inputClass}
                value={annualInvestmentRate}
                onChange={(e) => setAnnualInvestmentRate(e.target.value)}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8 pt-6 border-t border-fg/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <p className="text-xs text-fg-3 font-normal">
          Simulação mês a mês considerando reinvestimento automático da diferença de desembolso.
        </p>
        <button
          type="submit"
          className="min-h-[44px] w-full sm:w-auto px-7 py-2.5 rounded-full bg-accent text-accent-on hover:bg-accent-hover text-sm font-medium inline-flex items-center justify-center gap-2 cursor-pointer transition-[background-color,transform] duration-200 ease-numera active:scale-[0.97] shrink-0"
        >
          <span>Simular Cenários</span>
          <ArrowRight size={15} aria-hidden="true" />
        </button>
      </div>
    </motion.form>
  )
}
