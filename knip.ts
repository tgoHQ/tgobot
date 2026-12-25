import { defineConfig } from "knip/config";

export default defineConfig({
	entry: [
		"src/commands/**/*.{ts,tsx}",
		"src/listeners/**/*.{ts,tsx}",
		"src/interaction-handlers/**/*.{ts,tsx}",
		// imported by the compiled output of every .tsx file, via tsconfig's jsxImportSource
		"src/components/jsx-runtime.ts",
	],
	// ui components available for future messages and modals
	ignoreFiles: [
		"src/components/ui/RadioGroup.ts",
		"src/components/ui/StringSelect.ts",
		"src/components/ui/TextInput.ts",
	],
	// tsconfig's jsxImportSource, which Knip reads as a package name
	ignoreUnresolved: ["#components"],
});
