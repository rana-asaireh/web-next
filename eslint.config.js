import tsParser from '@typescript-eslint/parser';
import tsPlugin from '@typescript-eslint/eslint-plugin';
import reactPlugin from 'eslint-plugin-react';
import reactHooksPlugin from 'eslint-plugin-react-hooks';
import nextPlugin from '@next/eslint-plugin-next';
import prettierPlugin from 'eslint-plugin-prettier';
import importPlugin from 'eslint-plugin-import';

export default [
	// Global ignores: must be a separate object (only `ignores`), otherwise
	// `eslint .` can still lint generated files under `.next/` etc.
	{
		ignores: [
			'**/.next/**',
			'**/node_modules/**',
			'**/public/**',
			'**/dist/**',
			'**/build/**',
			'**/coverage/**',
			'next-env.d.ts',
			'**/test/**',
			'src/core/ui/components/kb-inputs/kb-editor/languages/**',
			'**/*.stories.tsx'
		]
	},
	{
		files: ['**/*.{js,jsx,ts,tsx}'],

		languageOptions: {
			parser: tsParser,
			parserOptions: {
				ecmaFeatures: {jsx: true},
				ecmaVersion: 'latest',
				sourceType: 'module'
			}
		},

		plugins: {
			'@typescript-eslint': tsPlugin,
			react: reactPlugin,
			'react-hooks': reactHooksPlugin,
			next: nextPlugin,
			prettier: prettierPlugin,
			import: importPlugin
		},

		settings: {
			react: {
				version: 'detect'
			},
			// Recommended: Add resolver settings so "import" can find your files
			'import/resolver': {
				typescript: true,
				node: true
			}
		},

		rules: {
			// === Prettier ===
			'prettier/prettier': [
				'error',
				{
					endOfLine: 'auto'
				}
			],
			// === Next.js ===
			'next/no-html-link-for-pages': ['error', './src'],
			'next/no-img-element': 'error',

			// === Console / variables ===
			'no-console': 'error',
			'no-unused-vars': 'off',

			'@typescript-eslint/no-unused-vars': [
				'error',
				{
					argsIgnorePattern: '^_',
					caughtErrorsIgnorePattern: '^_'
				}
			],

			// === JS correctness ===
			'no-var': 'error',
			'no-case-declarations': 'error',
			'no-const-assign': 'error',
			'no-debugger': 'error',
			'no-dupe-else-if': 'error',
			'no-duplicate-case': 'error',
			'no-empty-function': 'error',
			'no-empty-pattern': 'error',
			'no-useless-catch': 'warn',

			// === Imports ===
			'import/export': 'error',
			'import/no-unused-modules': 'error',

			// === TypeScript ===
			'@typescript-eslint/no-explicit-any': 'error',
			'@typescript-eslint/explicit-module-boundary-types': 'error',

			// === React ===
			'react-hooks/rules-of-hooks': 'error',
			'react-hooks/exhaustive-deps': 'warn',

			// === Formatting ===

			'padding-line-between-statements': [
				'error',
				{blankLine: 'always', prev: 'directive', next: '*'},
				{blankLine: 'always', prev: '*', next: 'return'},
				{blankLine: 'always', prev: '*', next: 'function'},
				{
					blankLine: 'always',
					prev: 'import',
					next: ['function', 'block', 'expression', 'class', 'export', 'const']
				}
			],

			// === Limits ===
			'max-lines': ['error', {max: 500, skipComments: true}]
		}
	}
];
