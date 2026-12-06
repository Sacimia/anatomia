import js from "@eslint/js";
import globals from "globals";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import { defineConfig, globalIgnores } from "eslint/config";

export default defineConfig([
  globalIgnores(["dist", "scripts"]),
  {
    files: ["**/*.{js,jsx}"],
    extends: [
      js.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      globals: globals.browser,
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
    rules: {
      "no-unused-vars": ["warn", { varsIgnorePattern: "^[A-Z_]" }],
      // as páginas exportam constantes junto com os componentes
      "react-refresh/only-export-components": "off",
    },
  },
  {
    // Código trazido do Anatomia em Questões: funciona, mas usa padrões
    // (Date.now e refs em funções do componente) que as regras novas do
    // React Compiler acusam. Ficam como aviso até o código ser revisado.
    files: ["src/questoes/**/*.{js,jsx}"],
    rules: {
      "react-hooks/purity": "warn",
      "react-hooks/refs": "warn",
      "react-hooks/immutability": "warn",
    },
  },
]);
