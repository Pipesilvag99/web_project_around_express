import js from "@eslint/js";
import tseslint from "typescript-eslint";
import prettierConfig from "eslint-config-prettier";

export default [
  { ignores: ["dist/", "node_modules/"] },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  prettierConfig,
  {
    files: ["src/**/*.ts"],
    languageOptions: {
      globals: {
        node: true,
        es2021: true,
      },
    },
    rules: {
      "no-underscore-dangle": ["error", { allow: ["_id"] }],
      "no-console": ["warn", { allow: ["warn", "error"] }],
      // Permite parámetros sin usar si empiezan con "_" (como _next en errorHandler)
      "@typescript-eslint/no-unused-vars": ["error", { argsIgnorePattern: "^_" }],
      // Necesario para extender el tipo Request de Express en src/types/express/index.d.ts
      "@typescript-eslint/no-namespace": ["error", { allowDeclarations: true }],
    },
  },
];
