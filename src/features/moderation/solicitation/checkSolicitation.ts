import { noul } from "@typesafe-ai/sdk";

import { jev } from "#infra/jev";

const questions = {
	badFaith: noul(
		"Is `message`, sent in a Discord server about camping and hiking, bad-faith spam or a scam?",
		{
			true: "Mass-posted spam or an attempt to defraud people: phishing, fake giveaways or free items, crypto or get-rich-quick schemes, account or follower selling, adult content bait, or job offers that move to private messages",
			false:
				"Genuine conversation, including short, off-topic, or rude messages, talking about or warning of scams, selling or giving away one's own used gear, and sharing a useful link",
		},
	),
	selfPromotion: noul(
		"Is the sender of `message`, sent in a Discord server about camping and hiking, promoting something of their own?",
		{
			true: "Asks people to visit, watch, buy, join, follow, or fill out the sender's own website, video channel, social media, business, app, survey, or community",
			false:
				"Genuine conversation, including recommending or asking about things the sender has no stake in, mentioning one's job or hobby without a pitch, and inviting people on a trip",
		},
	),
};

export type SolicitationCheck = {
	verdict: "ban" | "warn" | "suspicious" | "clean";
	/** probability from 0 to 1 that the message is bad-faith spam or a scam */
	badFaith: number;
	/** probability from 0 to 1 that the message promotes something of the sender's own */
	selfPromotion: number;
};

/** asks Jev whether a message is spam, a scam, or self-promotion */
export async function checkSolicitation(
	message: string,
): Promise<SolicitationCheck> {
	const { answers } = await jev.systemOne({ state: { message }, questions });
	const badFaith = answers.badFaith.noul;
	const selfPromotion = answers.selfPromotion.noul;

	return {
		verdict: verdictFor({ badFaith, selfPromotion }),
		badFaith,
		selfPromotion,
	};
}

function verdictFor({
	badFaith,
	selfPromotion,
}: Pick<SolicitationCheck, "badFaith" | "selfPromotion">) {
	if (badFaith >= 0.95) return "ban";
	if (badFaith >= 0.75 || selfPromotion >= 0.9) return "warn";
	if (badFaith >= 0.4 || selfPromotion >= 0.5) return "suspicious";
	return "clean";
}
