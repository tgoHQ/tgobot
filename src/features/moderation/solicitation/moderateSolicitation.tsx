import { type Message, MessageFlags, RESTJSONErrorCodes } from "discord.js";

import { fromJsx } from "#components/fromJsx";
import { createInfraction } from "#features/moderation/infractions/createInfraction";
import { InfractionTypes } from "#features/moderation/infractions/infractionTypes";
import { checkSolicitation } from "#features/moderation/solicitation/checkSolicitation";
import {
	SolicitationAlert,
	type SolicitationAlertProps,
} from "#features/moderation/solicitation/SolicitationAlert";
import { channels } from "#util/discordObjects";
import { isDiscordApiError } from "#util/isDiscordApiError";

const infractionTitles = { ban: "Bad-Faith", warn: "Warning" } as const;
type InfractionTitle = (typeof infractionTitles)[keyof typeof infractionTitles];

/** infractions being issued, so a burst of messages gets one infraction rather than one each */
const infractionsInProgress = new Set<string>();

/** checks a message for spam, scams, and self-promotion, then alerts mods and acts on the sender */
export async function moderateSolicitation(message: Message) {
	const check = await checkSolicitation(message.content);
	const { verdict } = check;
	if (verdict === "clean") return;

	// run independently so that either one failing doesn't stop the other
	await Promise.all([
		sendAlert(message, { ...check, verdict }),
		verdict !== "suspicious" && punish(message, infractionTitles[verdict]),
	]);
}

async function sendAlert(
	message: Message,
	check: SolicitationAlertProps["check"],
) {
	await channels.alert.send({
		components: fromJsx(<SolicitationAlert message={message} check={check} />),
		flags: MessageFlags.IsComponentsV2,
		allowedMentions: {},
	});
}

async function punish(message: Message, title: InfractionTitle) {
	await deleteMessage(message);
	await issueInfraction(message, title);
}

async function deleteMessage(message: Message) {
	try {
		await message.delete();
	} catch (error) {
		// already deleted, such as by a ban for another message in the same burst
		if (!isDiscordApiError(error, RESTJSONErrorCodes.UnknownMessage))
			throw error;
	}
}

async function issueInfraction(message: Message, title: InfractionTitle) {
	const type = InfractionTypes.find(
		(infractionType) =>
			infractionType.group === "Soliciting" && infractionType.title === title,
	);
	if (!type) throw new Error(`infraction type Soliciting: ${title} not found`);

	const key = `${message.author.id}:${title}`;
	if (infractionsInProgress.has(key)) return;
	infractionsInProgress.add(key);

	try {
		await createInfraction({
			type,
			user: message.author,
			author: message.client.user,
			comment: "Triggered by Steve Climber AutoMod",
		});
	} finally {
		infractionsInProgress.delete(key);
	}
}
