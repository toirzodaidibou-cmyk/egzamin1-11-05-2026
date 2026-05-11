"use client"

import { useTheme } from "next-themes"
import { Moon, Sun, Laptop } from "lucide-react"
import { useTranslations } from "next-intl"

export default function SettingsPage() {
  const { theme, setTheme } = useTheme()
  const t = useTranslations('Settings')

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">{t('title')}</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400">{t('subtitle')}</p>
      </div>

      <div className="bg-background border rounded-2xl shadow-sm p-6 space-y-6">
        <div>
          <h2 className="text-lg font-semibold text-foreground border-b pb-4 mb-4">{t('appearance')}</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">
            {t('themeDesc')}
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl">
            <button
              onClick={() => setTheme("light")}
              className={`flex flex-col items-center justify-center p-6 border-2 rounded-xl transition-all ${
                theme === "light" 
                  ? "border-blue-600 bg-blue-50/50 dark:bg-blue-900/20" 
                  : "border-gray-200 dark:border-gray-800 hover:border-gray-300 dark:hover:border-gray-700"
              }`}
            >
              <Sun className={`h-8 w-8 mb-3 ${theme === "light" ? "text-blue-600" : "text-gray-500"}`} />
              <span className={`font-medium ${theme === "light" ? "text-blue-600" : "text-gray-700 dark:text-gray-300"}`}>{t('light')}</span>
            </button>

            <button
              onClick={() => setTheme("dark")}
              className={`flex flex-col items-center justify-center p-6 border-2 rounded-xl transition-all ${
                theme === "dark" 
                  ? "border-blue-600 bg-blue-50/50 dark:bg-blue-900/20" 
                  : "border-gray-200 dark:border-gray-800 hover:border-gray-300 dark:hover:border-gray-700"
              }`}
            >
              <Moon className={`h-8 w-8 mb-3 ${theme === "dark" ? "text-blue-600" : "text-gray-500"}`} />
              <span className={`font-medium ${theme === "dark" ? "text-blue-600" : "text-gray-700 dark:text-gray-300"}`}>{t('dark')}</span>
            </button>

            <button
              onClick={() => setTheme("system")}
              className={`flex flex-col items-center justify-center p-6 border-2 rounded-xl transition-all ${
                theme === "system" 
                  ? "border-blue-600 bg-blue-50/50 dark:bg-blue-900/20" 
                  : "border-gray-200 dark:border-gray-800 hover:border-gray-300 dark:hover:border-gray-700"
              }`}
            >
              <Laptop className={`h-8 w-8 mb-3 ${theme === "system" ? "text-blue-600" : "text-gray-500"}`} />
              <span className={`font-medium ${theme === "system" ? "text-blue-600" : "text-gray-700 dark:text-gray-300"}`}>{t('system')}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
