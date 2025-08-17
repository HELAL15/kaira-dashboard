// tailwind.config.js
const plugin = require('tailwindcss/plugin');
module.exports = {
  theme: {
    container: {
      center: true,
      padding: '1rem',
      maxWidth: {
        DEFAULT: '100%',
        sm: '640px',
        md: '768px',
        lg: '1024px',
        xl: '1280px',
        '2xl': '1536px',
      },
    },
    extend: {
      fontFamily: {
        custom: ['sh-hello', 'sans-serif'], 
      },
      maxHeight: {
        0: "0",
        full: "100dvh",
      },

      borderRadius: {
        rounded: '7px',
      },

      borderColor: ['peer-checked'],

      colors: {
        body: {
          DEFAULT: "#F9FAFE",
          secondary: "#FFFFFF",
        },
        primary: {
          DEFAULT: "#247DBD",
          light:'#EFFAFB',
          hover: "#141414",
          white: "#FFFFFF",
        },

        userIo:{
          DEFAULT:'#0000000D',
        },
        p:{
          DEFAULT:'#00000080'
        },
        
        accent: {
          DEFAULT: "#333333",
          hover: "#141414",
        },
        light: "#7B7B7B17",
        star: "#FFAD33",
      },
      keyframes: {
        shake: {
          "10%, 90%": { transform: "translate3d(-1px, 0,0 )" },
          "20%, 80%": { transform: "translate3d(2px, 0,0 )" },
          "30%, 50%, 70%": { transform: "translate3d(-4px, 0,0 )" },
          "40%, 60%": { transform: "translate3d(4px, 0,0 )" },
        },
      },
      animation: {
        shake: "shake 1s ease-in-out",
      },
      boxShadow: {
        shadow: "0px 0px 6px 0px #A0A0A00D",
      },
    },
  },
  variants: {
    float: ["responsive", "direction"],
    margin: ["responsive", "direction"],
    padding: ["responsive", "direction"],
  },
  plugins: [
    function ({ addComponents, theme }) {
      addComponents({
        '.container-fluid': {
          width: '100%',
          maxWidth: '100%',
          paddingLeft: '16px',
        paddingRight: '16px',
        [`@media (min-width: ${theme('screens.sm')})`]: {
          paddingLeft: '24px',
          paddingRight: '24px',
        },
        [`@media (min-width: ${theme('screens.md')})`]: {
          paddingLeft: '32px',
          paddingRight: '32px',
        },
        [`@media (min-width: ${theme('screens.lg')})`]: {
          paddingLeft: '36px',
          paddingRight: '36px',
        },
        [`@media (min-width: ${theme('screens.xl')})`]: {
          paddingLeft: '46px',
          paddingRight: '46px',
        },
        },
        
      });
    },
    // ✅ Add this plugin to extend with custom utility class
    plugin(function ({ addUtilities }) {
      addUtilities({
        // '.hover-pop': {
        //   transition: 'transform 300ms ease-in-out',
        // },
        // '.hover-pop:hover': {
        //   transform: 'translateY(-2rem)', // Tailwind -translate-y-8 = 2rem
        // },
        '.hover-pop': {
            transition: 'transform 300ms ease-in-out, border 300ms ease-in-out',
          },
        '.hover-pop:hover' : {
             border : '1.5px solid var(--paginationStyle)',
          }
        });
    }),
    require("tailwindcss-dir")(),
  ],
}