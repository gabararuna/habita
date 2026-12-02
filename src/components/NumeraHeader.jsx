import { ArrowUpRight, Moon, Sun } from 'lucide-react'
import { motion, useReducedMotion, useScroll } from 'framer-motion'
import { useTheme } from '../theme/useTheme'
import { NumeraMark } from './BrandMarks'

function ScrollProgressHairline() {
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll()

  if (reduced) return null

  return (
    <motion.div
      aria-hidden="true"
      className="h-[1.5px] w-full bg-fg/40 origin-left pointer-events-none absolute bottom-0 left-0 right-0"
      style={{ scaleX: scrollYProgress }}
    />
  )
}

export default function NumeraHeader({ onLogoClick }) {
  const { theme, toggleTheme } = useTheme()
  const isLight = theme === 'light'
  const themeLabel = isLight ? 'Alternar para tema Ônix (escuro)' : 'Alternar para tema Algodão Cru (claro)'

  return (
    <header className="glass-bar sticky top-0 z-40">
      <div className="max-w-[1200px] mx-auto h-16 px-4 sm:px-6 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          {onLogoClick ? (
            <button
              type="button"
              onClick={onLogoClick}
              className="group inline-flex items-center gap-2.5 min-h-[44px] pr-1 rounded-full text-fg cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-fg/40 transition-transform duration-200 ease-numera active:scale-[0.98]"
              aria-label="Habita — Início"
            >
              <NumeraMark
                size={24}
                className="text-fg transition-transform duration-200 ease-numera group-hover:scale-[1.04]"
              />
              <span className="wordmark text-[18px] text-fg">Habita</span>
            </button>
          ) : (
            <div className="inline-flex items-center gap-2.5 min-h-[44px] pr-1 text-fg">
              <NumeraMark size={24} className="text-fg" />
              <span className="wordmark text-[18px] text-fg">Habita</span>
            </div>
          )}

          <span className="hidden sm:inline-block h-4 w-px bg-fg/12" aria-hidden="true" />

          <a
            href="https://gruponumera.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 min-h-[44px] px-2.5 rounded-full text-xs font-medium text-fg-3 hover:text-fg transition-colors duration-200 ease-numera focus:outline-none focus-visible:ring-2 focus-visible:ring-fg/40"
          >
            <span>Ecossistema Numera</span>
            <ArrowUpRight size={13} className="opacity-70" aria-hidden="true" />
          </a>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <a
            href="https://gruponumera.com"
            target="_blank"
            rel="noopener noreferrer"
            className="sm:hidden inline-flex items-center gap-1 min-h-[44px] px-2.5 rounded-full text-xs font-medium text-fg-3 hover:text-fg transition-colors duration-200 ease-numera"
          >
            <span>Numera</span>
            <ArrowUpRight size={12} aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={themeLabel}
            title={themeLabel}
            className="min-h-[44px] px-3.5 rounded-full border border-fg/12 bg-raised text-fg-2 hover:text-fg hover:bg-sunken inline-flex items-center gap-2 text-xs font-medium cursor-pointer transition-[background-color,border-color,color,transform] duration-200 ease-numera active:scale-[0.97]"
          >
            {isLight ? <Moon size={14} aria-hidden="true" /> : <Sun size={14} aria-hidden="true" />}
            <span>{isLight ? 'Ônix' : 'Algodão'}</span>
          </button>
        </div>
      </div>

      <ScrollProgressHairline />
    </header>
  )
}
