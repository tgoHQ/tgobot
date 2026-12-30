import dotenv from "dotenv";
dotenv.config({
	quiet: true,
});

import { z } from "zod";

const envSchema = z.object({
	// DISCORD
	TOKEN: z.string(),
	GUILD_ID: z.string().regex(/^\d{17,20}$/, "must be a Discord ID"),

	// KEYS AND URLS
	DB_URL: z.string(),
	GUIDE_SEARCH_URL: z.url(),
	ANTHROPIC_API_KEY: z.string().startsWith("sk-ant-"),
	TYPESAFE_API_KEY: z.string(),
});

export const env = envSchema.parse(process.env);
