import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        post: {
          app: '#090B10',
          canvas: '#0F1117',
          accent: '#3DDC84',
          white: '#FFFFFF',
          gray: '#BFC5D2',
          gray2: '#8A93A6',
          red: '#FF6B6B',
          border: '#2D313A',
          card: '#181C24',
          quote: '#11151D',
          black: '#000000',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      fontSize: {
        display: ['46px', { lineHeight: '1.05', fontWeight: '800' }],
        subtitle: ['28px', { lineHeight: '1.25', fontWeight: '500' }],
        cardTitle: ['30px', { lineHeight: '1.2', fontWeight: '600' }],
        body: ['24px', { lineHeight: '1.35', fontWeight: '500' }],
        quote: ['28px', { lineHeight: '1.25', fontWeight: '800' }],
        footer: ['22px', { lineHeight: '1.3', fontWeight: '500' }],
        badge: ['21px', { lineHeight: '1.2', fontWeight: '700' }],
      },
      borderRadius: {
        card: '20px',
      },
      boxShadow: {
        post: '0 24px 80px rgba(0, 0, 0, 0.35)',
      },
    },
  },
  plugins: [],
} satisfies Config;
