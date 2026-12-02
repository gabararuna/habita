import { motion } from 'framer-motion'
import { CheckCircle2, Home, TrendingUp } from 'lucide-react'
import { NUMERA_EASE } from '../constants/motion'
import { StatusDot } from './BrandMarks'

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.48, ease: NUMERA_EASE },
  },
}

export default function ResultsDashboard({ results }) {
  if (!results) return null

  const { financing, renting, inputs } = results

  const formatCurrency = (val) =>
    new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
      maximumFractionDigits: 0,
    }).format(Math.abs(val))

  const rentFinalWealth = renting.finalInvestedBalance
  // Final wealth for buyer includes the clean property + any investments made during months rent was more expensive.
  const buyFinalWealth = financing.finalPropertyValue + financing.finalInvestedBalance

  const isRentBetter = rentFinalWealth > buyFinalWealth

  const totalRentAportes = renting.monthlyList.reduce((acc, curr) => acc + curr.aporte, 0)
  const totalFinAportes = financing.monthlyList.reduce((acc, curr) => acc + curr.aporte, 0)

  const totalRentYield = renting.monthlyList.reduce((acc, curr) => acc + curr.yield, 0)
  const totalFinYield = financing.monthlyList.reduce((acc, curr) => acc + curr.yield, 0)

  const upfrontCapital = inputs.downPayment + (inputs.additionalCosts || 0)

  const maxWealth = Math.max(rentFinalWealth, buyFinalWealth, 1)
  const rentPct = Math.round((rentFinalWealth / maxWealth) * 100)
  const buyPct = Math.round((buyFinalWealth / maxWealth) * 100)
  const diffValue = Math.abs(rentFinalWealth - buyFinalWealth)

  return (
    <motion.section
      aria-label="Resultados da simulação"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6 mt-10"
    >
      {/* Resumo do vencedor */}
      <motion.div
        variants={cardVariants}
        className={`glass-2 rounded-card p-6 border ${
          isRentBetter ? 'border-positive/35' : 'border-info/35'
        }`}
      >
        <div className="flex items-start md:items-center flex-col md:flex-row gap-5">
          <div
            className={`w-11 h-11 rounded-icon flex items-center justify-center shrink-0 ${
              isRentBetter ? 'bg-positive/12 text-positive-fg' : 'bg-info/12 text-info-fg'
            }`}
          >
            <CheckCircle2 className="w-6 h-6" strokeWidth={1.6} aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <span className="label-ui text-fg-3 block mb-1">Veredito Patrimonial</span>
            <h2 className="text-xl md:text-2xl font-medium tracking-tight text-fg mb-1.5">
              {isRentBetter
                ? 'Alugar e Investir a diferença é mais vantajoso'
                : 'Comprar Financiado é mais vantajoso'}
            </h2>
            <p className="text-fg-2 text-sm md:text-base font-normal leading-relaxed">
              No final de{' '}
              <span className="text-fg font-medium num">{inputs.termMonths} meses</span>{' '}
              (<span className="num">{(inputs.termMonths / 12).toFixed(0)} anos</span>), a diferença
              de patrimônio líquido será de{' '}
              <span
                className={`font-semibold num ${
                  isRentBetter ? 'text-positive-fg' : 'text-info-fg'
                }`}
              >
                {formatCurrency(diffValue)}
              </span>{' '}
              em favor da opção campeã.
            </p>
          </div>
        </div>
      </motion.div>

      {/* Comparativo visual de patrimônio final */}
      <motion.div variants={cardVariants} className="glass-1 rounded-card p-5 md:p-6 space-y-4">
        <div className="flex items-center justify-between gap-4">
          <span className="label-ui text-fg-3">Comparativo de Patrimônio Final</span>
          <span className="text-xs text-fg-3 num">
            Diferença: {formatCurrency(diffValue)}
          </span>
        </div>

        <div className="space-y-3.5">
          <div>
            <div className="flex items-center justify-between text-sm mb-1.5">
              <span className="text-fg-2 font-medium">Alugar + Investir</span>
              <span className="text-fg font-medium num">{formatCurrency(rentFinalWealth)}</span>
            </div>
            <div className="h-2.5 w-full rounded-full bg-sunken overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${rentPct}%` }}
                transition={{ duration: 0.72, delay: 0.12, ease: NUMERA_EASE }}
                className={`h-full rounded-full ${isRentBetter ? 'bg-positive' : 'bg-fg-3'}`}
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between text-sm mb-1.5">
              <span className="text-fg-2 font-medium">Comprar Financiado</span>
              <span className="text-fg font-medium num">{formatCurrency(buyFinalWealth)}</span>
            </div>
            <div className="h-2.5 w-full rounded-full bg-sunken overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${buyPct}%` }}
                transition={{ duration: 0.72, delay: 0.2, ease: NUMERA_EASE }}
                className={`h-full rounded-full ${!isRentBetter ? 'bg-info' : 'bg-fg-3'}`}
              />
            </div>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Card Alugar */}
        <motion.div
          variants={cardVariants}
          className={`glass-2 rounded-card p-6 md:p-8 relative overflow-hidden group border ${
            isRentBetter ? 'border-positive/40' : 'border-fg/10'
          }`}
        >
          <div className="absolute top-2 right-2 p-4 opacity-[0.04] pointer-events-none">
            <TrendingUp className="w-32 h-32 text-fg" strokeWidth={1} aria-hidden="true" />
          </div>

          <div className="flex items-center justify-between gap-3 mb-6">
            <h3 className="text-lg font-medium text-fg tracking-tight">Cenário: Alugar</h3>
            <StatusDot
              tone={isRentBetter ? 'positive' : 'neutral'}
              label={isRentBetter ? 'Vencedor' : 'Comparativo'}
              className="text-xs font-medium"
            />
          </div>

          <div className="space-y-6 relative z-10">
            <div>
              <p className="label-ui text-fg-3 mb-2">Patrimônio Líquido Final</p>
              <p className="text-3xl md:text-4xl font-light text-fg tracking-tight num">
                {formatCurrency(rentFinalWealth)}
              </p>
            </div>

            <div className="pt-5 border-t border-fg/10 space-y-2.5">
              <div className="flex justify-between gap-4 py-1.5 border-b border-fg/8">
                <span
                  className="text-fg-2 text-sm font-normal"
                  title="Entrada + Custos mantidos e investidos (+)"
                >
                  Capital Inicial na Conta (+)
                </span>
                <span className="font-medium text-fg text-sm text-right num">
                  + {formatCurrency(upfrontCapital)}
                </span>
              </div>
              <div className="flex justify-between gap-4 py-1.5 border-b border-fg/8">
                <span
                  className="text-fg-2 text-sm font-normal"
                  title="Soma dos trocos mensais enquanto parcela > aluguel"
                >
                  Aportes Realizados (+)
                </span>
                <span className="font-medium text-fg text-sm text-right num">
                  + {formatCurrency(totalRentAportes)}
                </span>
              </div>
              <div className="flex justify-between gap-4 py-1.5 border-b border-fg/8">
                <span
                  className="text-fg-2 text-sm font-normal"
                  title="Puro rendimento de Juros Compostos ao longo dos anos"
                >
                  Rendimentos Acumulados (+)
                </span>
                <span className="font-medium text-positive-fg text-sm text-right num">
                  + {formatCurrency(totalRentYield)}
                </span>
              </div>

              <div className="flex justify-between gap-4 py-1.5 border-b border-fg/8">
                <span
                  className="text-fg-2 text-sm font-normal"
                  title="Saldo líquido (Capital + Aportes + Rendimentos)"
                >
                  Saldo em Dinheiro (+)
                </span>
                <span className="font-medium text-fg text-sm text-right num">
                  {formatCurrency(rentFinalWealth)}
                </span>
              </div>
              <div className="flex justify-between gap-4 py-1.5 border-b border-fg/8">
                <span className="text-fg-2 text-sm font-normal">Valor em Bens (+)</span>
                <span className="font-medium text-fg-2 text-sm text-right num">
                  {formatCurrency(0)}
                </span>
              </div>
              <div className="flex justify-between gap-4 py-2 border-b border-fg/10">
                <span
                  className="text-fg text-sm font-semibold"
                  title="Soma total do seu patrimônio (Dinheiro + Imóvel)"
                >
                  Patrimônio Total (=)
                </span>
                <span
                  className={`font-semibold text-sm text-right num ${
                    isRentBetter ? 'text-positive-fg' : 'text-fg'
                  }`}
                >
                  {formatCurrency(rentFinalWealth)}
                </span>
              </div>

              {/* O Desembolso é apenas comparativo */}
              <div className="flex justify-between gap-4 pt-1.5">
                <span
                  className="text-fg-3 text-sm font-normal"
                  title="Total afundado sem retorno (Sunk Cost - Ignorado na soma da conta)"
                >
                  Desembolso p/ Moradia (-)
                </span>
                <span className="font-medium text-negative-fg text-sm text-right num">
                  - {formatCurrency(renting.totalRentPaid)}
                </span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Card Comprar */}
        <motion.div
          variants={cardVariants}
          className={`glass-2 rounded-card p-6 md:p-8 relative overflow-hidden group border ${
            !isRentBetter ? 'border-info/40' : 'border-fg/10'
          }`}
        >
          <div className="absolute top-2 right-2 p-4 opacity-[0.04] pointer-events-none">
            <Home className="w-32 h-32 text-fg" strokeWidth={1} aria-hidden="true" />
          </div>

          <div className="flex items-center justify-between gap-3 mb-6">
            <h3 className="text-lg font-medium text-fg tracking-tight">Cenário: Financiar</h3>
            <StatusDot
              tone={!isRentBetter ? 'info' : 'neutral'}
              label={!isRentBetter ? 'Vencedor' : 'Comparativo'}
              className="text-xs font-medium"
            />
          </div>

          <div className="space-y-6 relative z-10">
            <div>
              <p className="label-ui text-fg-3 mb-2">Patrimônio Líquido Final</p>
              <p className="text-3xl md:text-4xl font-light text-fg tracking-tight num">
                {formatCurrency(buyFinalWealth)}
              </p>
            </div>

            <div className="pt-5 border-t border-fg/10 space-y-2.5">
              <div className="flex justify-between gap-4 py-1.5 border-b border-fg/8">
                <span
                  className="text-fg-2 text-sm font-normal"
                  title="Entrada + ITBI pagos para adquirir o bem (-)"
                >
                  Capital Desembolsado (-)
                </span>
                <span className="font-medium text-negative-fg text-sm text-right num">
                  - {formatCurrency(upfrontCapital)}
                </span>
              </div>
              <div className="flex justify-between gap-4 py-1.5 border-b border-fg/8">
                <span
                  className="text-fg-2 text-sm font-normal"
                  title="Soma dos trocos mensais quando aluguel ultrapassa a parcela"
                >
                  Aportes Realizados (+)
                </span>
                <span className="font-medium text-fg text-sm text-right num">
                  + {formatCurrency(totalFinAportes)}
                </span>
              </div>
              <div className="flex justify-between gap-4 py-1.5 border-b border-fg/8">
                <span
                  className="text-fg-2 text-sm font-normal"
                  title="Puro rendimento de Juros Compostos sobre os aportes tardios"
                >
                  Rendimentos Acumulados (+)
                </span>
                <span className="font-medium text-positive-fg text-sm text-right num">
                  + {formatCurrency(totalFinYield)}
                </span>
              </div>

              <div className="flex justify-between gap-4 py-1.5 border-b border-fg/8">
                <span
                  className="text-fg-2 text-sm font-normal"
                  title="Saldo líquido (Aportes + Rendimentos)"
                >
                  Saldo em Dinheiro (+)
                </span>
                <span className="font-medium text-fg text-sm text-right num">
                  {formatCurrency(financing.finalInvestedBalance)}
                </span>
              </div>
              <div className="flex justify-between gap-4 py-1.5 border-b border-fg/8">
                <span className="text-fg-2 text-sm font-normal">Valor em Bens (+)</span>
                <span className="font-medium text-fg text-sm text-right num">
                  {formatCurrency(financing.finalPropertyValue)}
                </span>
              </div>
              <div className="flex justify-between gap-4 py-2 border-b border-fg/10">
                <span
                  className="text-fg text-sm font-semibold"
                  title="Soma total do seu patrimônio (Dinheiro + Imóvel)"
                >
                  Patrimônio Total (=)
                </span>
                <span
                  className={`font-semibold text-sm text-right num ${
                    !isRentBetter ? 'text-info-fg' : 'text-fg'
                  }`}
                >
                  {formatCurrency(buyFinalWealth)}
                </span>
              </div>

              {/* O Desembolso é apenas comparativo */}
              <div className="flex justify-between gap-4 pt-1.5">
                <span
                  className="text-fg-3 text-sm font-normal"
                  title="Total afundado nas parcelas/juros (Sunk Cost)"
                >
                  Desembolso p/ Moradia (-)
                </span>
                <span className="font-medium text-negative-fg text-sm text-right num">
                  - {formatCurrency(financing.totalPaid)}
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.section>
  )
}
