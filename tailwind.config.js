/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"] ,
  safelist: [
    { pattern: /bg-(green|yellow|orange|red)-(50|100)/ },
    { pattern: /border-(green|yellow|orange|red)-200/ },
    { pattern: /text-(green|yellow|orange|red)-800/ }
  ],
  theme: {
    extend: {}
  },
  plugins: []
};
