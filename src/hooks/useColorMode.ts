import { useLayoutEffect, useState } from 'react'

export type ColorMode = 'system' | 'light' | 'dark'
export type AccentPalette = 'green' | 'purple' | 'golden'

const modeStorageKey = 'portfolio-color-mode'
const paletteStorageKey = 'portfolio-accent-palette'

const readColorMode = (): ColorMode => {
  const savedMode = window.localStorage.getItem(modeStorageKey)
  return savedMode === 'light' || savedMode === 'dark' ? savedMode : 'system'
}

const readAccentPalette = (): AccentPalette => {
  const savedPalette = window.localStorage.getItem(paletteStorageKey)
  return savedPalette === 'purple' || savedPalette === 'golden'
    ? savedPalette
    : 'green'
}

const useColorMode = () => {
  const [colorMode, setColorMode] = useState<ColorMode>(readColorMode)
  const [accentPalette, setAccentPalette] =
    useState<AccentPalette>(readAccentPalette)

  useLayoutEffect(() => {
    const colorScheme = window.matchMedia('(prefers-color-scheme: dark)')
    const applyTheme = () => {
      const theme =
        colorMode === 'system'
          ? colorScheme.matches
            ? 'dark'
            : 'light'
          : colorMode

      const root = document.documentElement
      root.setAttribute('data-bs-theme', theme)
      root.setAttribute('data-theme-palette', accentPalette)

      const themeColor = document.querySelector<HTMLMetaElement>(
        'meta[name="theme-color"]',
      )
      if (themeColor) {
        const themeColors = {
          green: { light: '#f8f9fa', dark: '#212529' },
          purple: { light: '#fdfbff', dark: '#211f27' },
          golden: { light: '#fffefa', dark: '#25231c' },
        }
        themeColor.content = themeColors[accentPalette][theme]
      }
    }

    applyTheme()
    window.localStorage.setItem(modeStorageKey, colorMode)
    window.localStorage.setItem(paletteStorageKey, accentPalette)

    if (colorMode === 'system') {
      colorScheme.addEventListener('change', applyTheme)
      return () => colorScheme.removeEventListener('change', applyTheme)
    }
  }, [accentPalette, colorMode])

  return { colorMode, setColorMode, accentPalette, setAccentPalette }
}

export default useColorMode
