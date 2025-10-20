import { Moon, Sun } from "lucide-react"
import { useTheme } from "../hooks/useTheme"

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()

  return (
    <button
      onClick={toggleTheme}
      className="flex items-center gap-2 rounded-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-sm text-slate-700 dark:text-slate-200 shadow-sm hover:shadow transition-all"
      title="Alternar tema"
    >
      {theme === "dark" ? (
        <>
          <Sun size={16} /> <span>Claro</span>
        </>
      ) : (
        <>
          <Moon size={16} /> <span>Escuro</span>
        </>
      )}
    </button>
  )
}
