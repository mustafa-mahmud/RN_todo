/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all files that contain Nativewind classes.
  content: ['./app/**/*.{js,jsx,ts,tsx}', './components/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        bg: '#EB4C4C',
        secondary: '#FF7070',
        regular: '#FFA6A6',
      },
      fontFamily: {
        rbBold: ['Robo_Bold', 'sans-sherif'],
        rbMedium: ['Robo_Medium', 'sans-sherif'],
        rbRegular: ['Robo_Regular', 'sans-sherif'],
        uDog: ['Underdog', 'sans-sherif'],
      },
    },
  },
  plugins: [],
};
