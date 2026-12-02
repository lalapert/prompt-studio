module.exports = {
  content: ['./index.html', './src/app.js'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Noto Sans KR"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        surface: {
          950: '#0a0b0e',
          900: '#111318',
          850: '#161922',
          800: '#1c202b',
          700: '#272c3a',
        }
      }
    }
  }
};
