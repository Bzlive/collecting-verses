module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    colors: {
      'primary': {
        DEFAULT: '#3F60FE',
        100: '#E8EDFD',
      },
      'danger': {
        DEFAULT: '#EC4700',
      },
      'light-gary': '#F0F0F0',
      'gary-f5': '#F5F5F5',
      'text-color': {
        DEFAULT: '#0B1729',
        4: 'rgba(11, 23, 41, 0.04)',
      },
      'white-80': '#4E6CFE',
      'disabled': '#8C8C8C',
      'light-green': '#4EB700',
      'secondary-green': '#69B146',
      'secondary-gary': '#666666',
      'light-red': '#f86822',
      'gray-99': '#999999',
      'light-blue': '#4655AF',
      'gray-bd': '#BDBDBD',
      'gray-f8': '#F8F8F8',
      'light-yellow': '#FFB600',
    },
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif', 'DINAlternate'],
      },
    },
  },
  corePlugins: {
    // 小程序不支持 preflight（会注入 * { margin: 0 } 等，可能冲突）
    preflight: false,
  },
  plugins: []
}
