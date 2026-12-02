import { Moon, Sun } from 'lucide-react'
import { useTheme } from '../theme/useTheme'
import { NumeraMark } from './BrandMarks'

export default function NumeraHeader({ onLogoClick }) {
  const { theme, toggleTheme } = useTheme()
  const isLight = theme === 'light'
  const themeLabel = isLight ? 'Alternar para tema Ônix (escuro)' : 'Alternar para tema Algodão Cru (claro)'

  return (
    <header className="sticky top-0 z-50 glass-bar">
      <div className="max-w-[1120px] mx-auto h-16 px-4 sm:px-6 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onLogoClick}
            disabled={!onLogoClick}
            className={`group inline-flex items-center gap-2.5 min-h-[44px] rounded-full text-fg focus:outline-none focus-visible:ring-2 focus-visible:ring-fg/40 shrink-0 ${
              onLogoClick ? 'cursor-pointer' : 'cursor-default'
            }`}
            aria-label="Habita — Início"
          >
            <NumeraMark
              size={22}
              className={`text-fg shrink-0 ${
                onLogoClick ? 'transition-transform duration-200 ease-numera group-hover:scale-[1.04]' : ''
              }`}
            />
            <span className="wordmark text-[17px] text-fg">Habita</span>
          </button>

          <span className="hidden sm:inline-block h-3.5 w-px bg-fg/14 mx-0.5 shrink-0" aria-hidden="true" />

          <a
            href="https://gruponumera.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center min-h-[44px] text-xs font-medium text-fg-3 hover:text-fg transition-colors duration-200 ease-numera whitespace-nowrap"
          >
            Por Numera
          </a>
        </div>

        <button
          type="button"
          onClick={toggleTheme}
          aria-label={themeLabel}
          title={themeLabel}
          className="min-h-[44px] px-3.5 rounded-full border border-fg/12 bg-raised text-fg-2 hover:text-fg hover:bg-sunken inline-flex items-center gap-2 text-xs font-medium cursor-pointer transition-[background-color,border-color,color,transform] duration-200 ease-numera active:scale-[0.97] shrink-0"
        >
          {isLight ? <Moon size={14} aria-hidden="true" /> : <Sun size={14} aria-hidden="true" />}
          <span>{isLight ? 'Ônix' : 'Algodão'}</span>
        </button>
      </div>
    </header>
  )
}
