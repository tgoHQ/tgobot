import { TypeSafeClient } from "@typesafe-ai/sdk";

import { env } from "#env";

/** client for Jev, a model that answers typed questions with probabilities */
export const jev = new TypeSafeClient({
	apiKey: env.TYPESAFE_API_KEY,
	// pinned because probability thresholds are tuned per version
	defaultModel: "jev-1.14.0",
});
