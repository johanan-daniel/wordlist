import js from "@eslint/js";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import { defineConfig, globalIgnores } from "eslint/config";
import globals from "globals";
import tseslint from "typescript-eslint";

/** Blocks relative imports that reach into the given folders under src/. */
function forbidImportsFrom(...folders) {
  return {
    "no-restricted-imports": [
      "error",
      {
        patterns: folders.map((folder) => ({
          regex: `^\\.{1,2}/(.*/)?${folder}(/|$)`,
          message: `Don't import from src/${folder} here. Put code used by both sides in src/shared.`,
        })),
      },
    ],
  };
}

export default defineConfig([
  globalIgnores(["dist", ".wrangler", "coverage", "worker-configuration.d.ts"]),
  js.configs.recommended,
  tseslint.configs.recommended,
  {
    files: ["src/client/**/*.{ts,tsx}"],
    extends: [reactHooks.configs.flat.recommended, reactRefresh.configs.vite],
    languageOptions: { globals: globals.browser },
    rules: forbidImportsFrom("server"),
  },
  {
    files: ["src/server/**/*.ts"],
    rules: forbidImportsFrom("client"),
  },
  {
    files: ["src/shared/**/*.ts"],
    rules: forbidImportsFrom("client", "server"),
  },
]);
