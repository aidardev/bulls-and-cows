import js from '@eslint/js';
import prettier from 'eslint-config-prettier/flat';
import { defineConfig, globalIgnores } from 'eslint/config';
import tseslint from 'typescript-eslint';

export default defineConfig(
    globalIgnores(['dist/']),
    {
        files: ['**/*.{js,mjs,cjs,ts}'],
        extends: [js.configs.recommended, tseslint.configs.recommended],
    },
    prettier,
);
