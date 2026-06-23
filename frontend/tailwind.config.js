/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#1C1B19',
        paper: '#F4F0E8',
        rail: '#E3DCCB',
        signal: '#E8542A',
        sage: '#7A8B7F',
        brick: '#C44536',
        graphite: '#4A4742'
      },
      fontFamily: {
        display: ['"Oswald"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
        body: ['"Inter"', 'sans-serif']
      },
      letterSpacing: {
        widest2: '0.18em'
      },
      keyframes: {
        beacon: {
          '0%, 100%': { opacity: '1', boxShadow: '0 0 0 0 rgba(122,139,127,0.5)' },
          '50%': { opacity: '0.85', boxShadow: '0 0 0 6px rgba(122,139,127,0)' }
        },
        beaconOff: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.6' }
        }
      },
      animation: {
        beacon: 'beacon 2.2s ease-in-out infinite',
        beaconOff: 'beaconOff 1.2s ease-in-out infinite'
      }
    }
  },
  plugins: []
}
