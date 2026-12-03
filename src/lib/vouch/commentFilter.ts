import { noul, TypeSafeClient } from "@typesafe-ai/sdk";

const client = new TypeSafeClient();

/** likelihood at or above which a comment is rejected as negative */
const NEGATIVE_THRESHOLD = 0.7;

/** whether a vouch comment says something negative about the person */
export async function isNegativeComment(comment: string) {
	const { answers } = await client.systemOne({
		state: {
			context:
				"A Discord member wrote this comment when vouching for someone they met up with in person.",
			comment,
		},
		questions: {
			negative: noul(
				"Does the comment say anything negative about the person, such as a criticism, complaint, or warning?",
			),
		},
	});

	return answers.negative.noul >= NEGATIVE_THRESHOLD;
}
