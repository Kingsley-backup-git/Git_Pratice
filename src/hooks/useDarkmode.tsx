'use client'
import { useTheme } from 'next-themes';
import React from 'react'

export default function UseDarkmode() {
    const { resolvedTheme, setTheme } = useTheme();
    const toggleTheme = () => {
      setTheme(resolvedTheme === "light" ? "dark" : "light");
    };
  return {
    toggleTheme,
resolvedTheme
  }
}