/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        neon: {
          green: '#39FF14',      // 霓虹绿主色
          dark: '#0F3415',       // 深绿色（边框/背景）
          light: '#A1FF8F',      // 浅绿色（高光）
        },
        dark: {
          900: '#0A0A0A',        // 纯黑背景
          800: '#121212',        // 深灰背景
          700: '#1E1E1E',        // 灰色边框
        },
        glass: {
          DEFAULT: 'rgba(15, 52, 21, 0.2)',    // 玻璃态背景
          dark: 'rgba(10, 10, 10, 0.7)',       // 深色玻璃态
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],         // 正文字体
        display: ['Space Grotesk', 'sans-serif'], // 标题字体
      },
      boxShadow: {
        'neon': '0 0 5px #39FF14, 0 0 10px #39FF14, 0 0 15px #39FF14', // 霓虹阴影
        'neon-sm': '0 0 2px #39FF14, 0 0 5px #39FF14', // 小霓虹阴影
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite', // 慢脉冲动画
        'float': 'float 6s ease-in-out infinite', // 悬浮动画
        'glow': 'glow 2s ease-in-out infinite alternate', // 发光动画
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 5px #39FF14' },
          '100%': { boxShadow: '0 0 15px #39FF14, 0 0 25px #A1FF8F' },
        }
      }
    },
  },
  plugins: [],
}