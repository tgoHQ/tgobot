import { defineConfig } from "oxlint";

export default defineConfig({
	plugins: ["eslint", "typescript", "unicorn", "oxc", "promise"],
	categories: {
		correctness: "error",
		suspicious: "error",
		perf: "error",
	},
	options: {
		typeAware: true,
		reportUnusedDisableDirectives: "error",
	},
	rules: {
		// EXTRA ENABLING
		"no-empty": "error",
		"no-var": "error",
		"prefer-const": "error",
		"typescript/ban-ts-comment": "error",
		"typescript/no-deprecated": "error",
		"typescript/no-explicit-any": "error",
		"typescript/no-misused-promises": "error",
		"typescript/no-unsafe-argument": "error",
		"typescript/no-unsafe-assignment": "error",
		"typescript/no-unsafe-call": "error",
		"typescript/no-unsafe-function-type": "error",
		"typescript/no-unsafe-member-access": "error",
		"typescript/no-unsafe-return": "error",
		"typescript/prefer-nullish-coalescing": "error",
		"typescript/return-await": "error",
		"typescript/switch-exhaustiveness-check": "error",
		// no assigning arrow functions to variables
		"func-style": ["error", "declaration"],
		// single letters only for an index, sort comparators, and ignored params
		"id-length": [
			"error",
			{ exceptions: ["i", "a", "b", "_"], checkGeneric: false },
		],

		// DISABLING
		// discord.js objects render as mentions in template strings, e.g. `${user}`
		"typescript/restrict-template-expressions": "off",
		// Discord API calls often must run in order (message order, reply chains, edits to one member)
		"no-await-in-loop": "off",
		// handlers mix `return interaction.reply(...)` with bare `return;` guards; tsc's noImplicitReturns covers real misses
		"typescript/consistent-return": "off",
		// its suggested fix mutates the source objects, and copying is the intent
		"oxc/no-map-spread": "off",
	},
});
