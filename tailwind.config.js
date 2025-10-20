/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      screens: {
        xs: "320px",  // Microdevices (feature phones, relógios)
        sm: "375px",  // Smartphones muito pequenos
        md: "475px",  // Smartphones padrão
        lg: "640px",  // Smartphones grandes / phablets
        xl: "768px",  // Tablets pequenos
        "2xl": "1024px", // Tablets médios / notebooks compactos
        "3xl": "1280px", // Laptops convencionais
        "4xl": "1536px", // Monitores grandes / ultrawide comum
        "5xl": "1920px", // FullHD / 2K
        "6xl": "2560px", // 2K+, multitela
        "7xl": "3440px", // Ultrawide extremo / 4K+
      },
    },
  },
  plugins: [],
}
