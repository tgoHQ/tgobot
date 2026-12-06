import { createHash } from "node:crypto";

import { ContainerBuilder, MessageFlags } from "discord.js";

import { getInfoChannelContent } from "#features/info-channel/content";
import { channels } from "#util/discordObjects";

/** a fingerprint of the containers that fits a component id: a positive 32-bit integer (0 means unset) */
function hashContainers(containers: ContainerBuilder[]) {
	const json = JSON.stringify(
		containers.map((container) => container.toJSON()),
	);
	return (
		(createHash("sha256").update(json).digest().readUInt32BE() % 0x7fffffff) + 1
	);
}

/**
 * makes the bot's messages in the info channel match `getInfoChannelContent()`, deleting and reposting all of them when the content differs.
 * the first container's component id holds a hash of the content it was posted with
 */
export async function syncInfoMessages() {
	const channel = channels.info;
	const infoContainers = getInfoChannelContent().map((element) => {
		if (!(element instanceof ContainerBuilder))
			throw new Error("Each info channel message must be a Container");
		return element;
	});
	const hash = hashContainers(infoContainers);

	const messages = await channel.messages.fetch();
	const ownMessages = [...messages.values()]
		.filter((message) => message.author.id === message.client.user.id)
		.toSorted((a, b) => a.createdTimestamp - b.createdTimestamp);

	const postedHash = ownMessages[0]?.components[0]?.id;
	if (postedHash === hash && ownMessages.length === infoContainers.length)
		return;

	await Promise.all(ownMessages.map((message) => message.delete()));

	infoContainers[0]?.setId(hash);
	// sequential so messages post in section order
	for (const container of infoContainers) {
		await channel.send({
			components: [container],
			flags: MessageFlags.IsComponentsV2,
			allowedMentions: {},
		});
	}
}
