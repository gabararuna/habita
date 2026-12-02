import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { NUMERA_EASE } from '../constants/motion'

export default function EvolutionTable({ results }) {
  const [activeTab, setActiveTab] = useState('rent') // 'buy' or 'rent'

  if (!results) return null

  const formatCurrency = (val) =>
    new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
      maximumFractionDigits: 0,
    }).format(val)

  const monthlyFinancing = results.financing.monthlyList
  const monthlyRent = results.renting.monthlyList

  const currentData = activeTab === 'rent' ? monthlyRent : monthlyFinancing

  return (
    <motion.section
      aria-label="Evolução analítica mês a mês"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.48, delay: 0.14, ease: NUMERA_EASE }}
      className="mt-12 w-full"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
        <div>
          <span className="label-ui text-fg-3 block mb-1.5">Detalhamento Mensal</span>
          <h2 className="text-2xl font-light text-fg tracking-tight">Evolução Analítica</h2>
          <p className="text-fg-2 text-sm mt-1 font-normal">
            Valores mês a mês do aluguel, das parcelas e do saldo investido.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Alternar tabela de evolução"
          className="inline-flex bg-sunken/70 border border-fg/10 rounded-full p-1 self-start md:self-auto"
        >
          {[
            { id: 'rent', label: 'Tabela de Aluguel' },
            { id: 'buy', label: 'Tabela de Financiamento' },
          ].map((tab) => {
            const active = activeTab === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`relative min-h-[44px] px-5 rounded-full text-sm font-medium cursor-pointer transition-colors duration-200 ease-numera ${
                  active ? 'text-accent-on' : 'text-fg-3 hover:text-fg'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="habita-table-tab"
                    transition={{ duration: 0.28, ease: NUMERA_EASE }}
                    className="absolute inset-0 rounded-full bg-accent"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            )
          })}
        </div>
      </div>

      <div className="glass-2 rounded-card overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, ease: NUMERA_EASE }}
            className="overflow-x-auto max-h-[600px] relative"
          >
            <table className="w-full text-left text-sm text-fg-2 relative">
              <thead className="bg-raised/95 border-b border-fg/10 text-fg-3 sticky top-0 z-20 backdrop-blur-md">
                <tr>
                  <th className="px-5 py-4 label-ui whitespace-nowrap">Mês</th>
                  <th className="px-5 py-4 label-ui whitespace-nowrap">
                    {activeTab === 'rent' ? 'Aluguel' : 'Parcela'}
                  </th>
                  <th className="px-5 py-4 label-ui whitespace-nowrap">Condomínio</th>
                  <th className="px-5 py-4 label-ui whitespace-nowrap">Juros ao Banco</th>
                  <th className="px-5 py-4 label-ui whitespace-nowrap">Dívida Restante</th>
                  <th className="px-5 py-4 label-ui whitespace-nowrap">Saldo Inicial</th>
                  <th className="px-5 py-4 label-ui whitespace-nowrap">Aporte Mês</th>
                  <th className="px-5 py-4 label-ui whitespace-nowrap">Rendimento</th>
                  <th className="px-5 py-4 label-ui whitespace-nowrap">Total na Conta</th>
                  <th className="px-5 py-4 label-ui whitespace-nowrap">Valor Imóvel</th>
                  <th className="px-5 py-4 label-ui text-fg whitespace-nowrap">Patrimônio Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-fg/8">
                {currentData.map((row) => (
                  <tr
                    key={row.month}
                    className="hover:bg-sunken/45 transition-colors duration-150 ease-numera"
                  >
                    <td className="px-5 py-3.5 text-fg font-medium num">{row.month}</td>
                    <td className="px-5 py-3.5 text-negative-fg num">
                      {formatCurrency(row.baseHousingCost)}
                    </td>
                    <td className="px-5 py-3.5 text-negative-fg num">
                      {formatCurrency(row.condoCost)}
                    </td>
                    <td className="px-5 py-3.5 text-fg-2 num">
                      {formatCurrency(row.interestToBank)}
                    </td>
                    <td className="px-5 py-3.5 text-fg-2 num">
                      {formatCurrency(row.debtBalance)}
                    </td>

                    <td className="px-5 py-3.5 text-fg-2 num">
                      {formatCurrency(row.initialAccountBalance)}
                    </td>
                    <td className="px-5 py-3.5 text-fg num">
                      +{formatCurrency(row.aporte)}
                    </td>
                    <td className="px-5 py-3.5 text-positive-fg num">
                      +{formatCurrency(row.yield)}
                    </td>
                    <td
                      className={`px-5 py-3.5 font-medium num ${
                        activeTab === 'rent' ? 'text-positive-fg' : 'text-info-fg'
                      }`}
                    >
                      {formatCurrency(row.finalAccountBalance)}
                    </td>

                    <td className="px-5 py-3.5 text-fg-2 num">
                      {formatCurrency(row.propertyValue)}
                    </td>
                    <td className="px-5 py-3.5 font-semibold text-fg num">
                      {formatCurrency(row.totalPatrimony)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.section>
  )
}
