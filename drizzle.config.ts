/// <reference types="node" />
import { defineConfig } from "drizzle-kit";

export default defineConfig({
	out: "./drizzle",
	dialect: "postgresql",
	schema: "./src/db/schema.ts",
	dbCredentials: {
		url: process.env["DB_URL"]!,
	},
});
