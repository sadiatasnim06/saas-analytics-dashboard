"use client"

import { useColorMode } from "@/theme/color-mode"

export function useChartTheme() {
  const { colorMode } = useColorMode()
  const dark = colorMode === "dark"

  return {
    brand: dark ? "#5d93bf" : "#2c5d86",
    brandSoft: dark ? "#96bad8" : "#5d93bf",
    scale: dark ? "#c5d9eb" : "#244b6c",
    grid: dark ? "#1d3c56" : "#c5d9eb",
    text: dark ? "#c5d9eb" : "#244b6c",
  }
}
