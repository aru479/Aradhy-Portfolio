import React, { useEffect, useState } from 'react';
import { Sun, Moon } from 'lucide-react';

export function ThemeToggle() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('aradhy-theme');
      if (stored) return stored === 'dark';
      // Default to light as requested: "Premium light interface. Warm white backgrounds."
      return false;
    }
    return false;
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      localStorage.setItem('aradhy-theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('aradhy-theme', 'light');
    }
  }, [isDark]);

  return (
    <button
      type="button"
      onClick={() => setIsDark(!isDark)}
      aria-label={isDark ? 'Switch to warm light theme' : 'Switch to dark theme'}
      className="p-2.5 rounded-full border border-stone-200 dark:border-stone-800 bg-white/80 dark:bg-stone-900/80 text-stone-700 dark:text-stone-300 hover:text-cobalt-600 dark:hover:text-cobalt-400 hover:border-cobalt-300 dark:hover:border-cobalt-700 transition-all shadow-sm focus:outline-none focus:ring-2 focus:ring-cobalt-500/50"
    >
      {isDark ? (
        <Sun className="w-4 h-4 text-amber-400 transition-transform duration-300 rotate-0 hover:rotate-90" />
      ) : (
        <Moon className="w-4 h-4 text-cobalt-600 transition-transform duration-300 hover:-rotate-12" />
      )}
    </button>
  );
}

export default ThemeToggle;
