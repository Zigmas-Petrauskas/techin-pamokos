import { defineConfig } from "eslint/config";
import js from "@eslint/js";
import globals from "globals";
import prettierRecommended from "eslint-plugin-prettier/recommended";

export default defineConfig([
  // Ignoruojami katalogai
  {
    ignores: ["node_modules/**", "coverage/**"],
  },

  // JavaScript ir Node.js konfigūracija
  {
    files: ["**/*.js"],
    extends: [js.configs.recommended],

    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      globals: globals.node,
    },

    // Papildomos kodo kokybės taisyklės
    rules: {
      eqeqeq: ["error", "always"],
      curly: ["error", "all"],
      "no-unused-vars": "error",
    },
  },

  // Prettier integracija su ESLint
  prettierRecommended,
]);
