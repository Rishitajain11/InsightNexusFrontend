import { createContext, useContext, useState, useEffect, type ReactNode } from 'react'

export type Theme = 'dark' | 'light' | 'system'
export type Accent = 'blue' | 'purple' | 'cyan' | 'emerald' | 'orange' | 'rose'

interface AppContextType {
  theme: Theme
  setTheme: (t: Theme) => void
  accent: Accent
  setAccent: (a: Accent) => void
  isDark: boolean
}

export const AppContext = createContext<AppContextType>({
  theme: 'dark',
  setTheme: () => {},
  accent: 'blue',
  setAccent: () => {},
  isDark: true,
})

export const useApp = () => useContext(AppContext)

export function AppProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>('dark')
  const [accent, setAccentState] = useState<Accent>('blue')

  const systemDark = () =>
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-color-scheme: dark)').matches

  const isDark = theme === 'dark' || (theme === 'system' && systemDark())

  useEffect(() => {
    document.documentElement.dataset.theme = isDark ? 'dark' : 'light'
  }, [isDark])

  useEffect(() => {
    document.documentElement.dataset.accent = accent
  }, [accent])

  useEffect(() => {
    document.documentElement.dataset.theme = 'dark'
    document.documentElement.dataset.accent = 'blue'
  }, [])

  const setTheme = (t: Theme) => {
    setThemeState(t)
    const resolved = t === 'system' ? (systemDark() ? 'dark' : 'light') : t
    document.documentElement.dataset.theme = resolved
  }

  const setAccent = (a: Accent) => {
    setAccentState(a)
    document.documentElement.dataset.accent = a
  }

  return (
    <AppContext.Provider value={{ theme, setTheme, accent, setAccent, isDark }}>
      {children}
    </AppContext.Provider>
  )
}
