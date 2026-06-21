import type { Config } from 'tailwindcss';

export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        ink: 'var(--ink)',
        'ink-soft': 'var(--ink-soft)',
        paper: 'var(--paper)',
        'paper-alt': 'var(--paper-alt)',
        lumen: 'var(--lumen)',
        rule: 'var(--rule)'
      },
      fontFamily: {
        display: ['Fraunces Variable', 'Fraunces', 'serif'],
        body: ['Inter Tight Variable', 'Inter Tight', 'sans-serif'],
        mono: ['JetBrains Mono Variable', 'JetBrains Mono', 'monospace']
      }
    }
  }
} satisfies Config;
