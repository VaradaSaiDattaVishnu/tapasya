/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      /* -------------------------------------------------------
         Tapasya -- Trauma-informed design system
         Calm. Slow. Optional. Like a warm, quiet library.
       ------------------------------------------------------- */

      colors: {
        /* --- Canvas & Surface (backgrounds) --- */
        canvas:   'var(--color-canvas)',
        surface:  'var(--color-surface)',
        elevated: 'var(--color-elevated)',

        /* --- Ink (text) --- */
        ink: {
          primary:   'var(--color-ink-primary)',
          secondary: 'var(--color-ink-secondary)',
          tertiary:  'var(--color-ink-tertiary)',
        },

        /* --- Accents (intentional, never punitive) --- */
        accent: {
          grounded: 'var(--color-accent-grounded)',   // sage  -- "yes, that's right"
          noticed:  'var(--color-accent-noticed)',     // amber -- "pause, notice"
          stilled:  'var(--color-accent-stilled)',     // slate-blue -- neutral calm
          warm:     'var(--color-accent-warm)',        // terracotta -- sparingly, NEVER for "wrong"
        },

        /* --- Lines & Borders --- */
        'line-soft': 'var(--color-line-soft)',

        /* --- Focus ring --- */
        'focus-ring': 'var(--color-focus-ring)',
      },

      fontFamily: {
        ui:      ['Inter', 'system-ui', 'sans-serif'],
        reading: ['"Source Serif 4"', '"Iowan Old Style"', 'serif'],
        mono:    ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },

      fontSize: {
        /* Slightly larger scale for calm reading */
        'body':    ['1.0625rem', { lineHeight: '1.6' }],     /* 17px */
        'body-lg': ['1.1875rem', { lineHeight: '1.6' }],     /* 19px */
        'caption': ['0.8125rem', { lineHeight: '1.5' }],     /* 13px */
        'small':   ['0.875rem',  { lineHeight: '1.5' }],     /* 14px */
      },

      maxWidth: {
        reading: '68ch',
      },

      spacing: {
        /* Named spacing for consistent calm rhythm */
        'breath':    '2rem',
        'pause':     '1.5rem',
        'rest':      '1rem',
        'whisper':   '0.5rem',
        'touch':     '0.25rem',
      },

      borderRadius: {
        'calm':   '0.625rem',   /* 10px -- soft but not bubbly  */
        'gentle': '0.875rem',   /* 14px -- for cards            */
        'round':  '9999px',     /* pills                        */
      },

      boxShadow: {
        /* Quiet, warm shadows -- no harsh drop shadows */
        'rest':     '0 1px 3px 0 rgba(31,27,22,0.04), 0 1px 2px -1px rgba(31,27,22,0.03)',
        'lifted':   '0 4px 12px -2px rgba(31,27,22,0.06), 0 2px 6px -2px rgba(31,27,22,0.04)',
        'held':     '0 8px 24px -4px rgba(31,27,22,0.08), 0 4px 10px -4px rgba(31,27,22,0.05)',
        'focus':    '0 0 0 3px var(--color-focus-ring-alpha)',
      },

      transitionDuration: {
        'instant': '80ms',
        'quick':   '180ms',
        'normal':  '280ms',
        'slow':    '480ms',
        'breath':  '4000ms',
      },

      transitionTimingFunction: {
        'calm':   'cubic-bezier(0.4, 0.0, 0.2, 1)',     /* ease-out, unhurried    */
        'settle': 'cubic-bezier(0.22, 1, 0.36, 1)',     /* gentle deceleration    */
        'inhale': 'cubic-bezier(0.4, 0.0, 0.6, 1)',     /* breathing-in curve     */
      },

      keyframes: {
        'breathe': {
          '0%, 100%': { opacity: '0.6' },
          '50%':      { opacity: '1' },
        },
        'fade-in': {
          '0%':   { opacity: '0', transform: 'translateY(4px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-out': {
          '0%':   { opacity: '1', transform: 'translateY(0)' },
          '100%': { opacity: '0', transform: 'translateY(4px)' },
        },
      },

      animation: {
        'breathe':  'breathe 4s ease-in-out infinite',
        'fade-in':  'fade-in 280ms cubic-bezier(0.22, 1, 0.36, 1)',
        'fade-out': 'fade-out 280ms cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
}
