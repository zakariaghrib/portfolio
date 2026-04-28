/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Tu pourras ajouter tes couleurs personnalisées ici plus tard
        primary: "#0f172a", // Exemple de bleu très foncé
        accent: "#3b82f6",  // Exemple de bleu clair
      }
    },
  },
  plugins: [],
}