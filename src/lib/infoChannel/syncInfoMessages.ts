import {
	type APIContainerComponent,
	ContainerComponent,
	MessageFlags,
} from "discord.js";

import { channels } from "#lib/discordObjects";
import { getInfoChannelContent } from "#lib/infoChannel/content";

// what members see; Discord adds ids, defaults, and `null`s that the generated containers lack
const comparedKeys = new Set([
	"type",
	"components",
	"accessory",
	"content",
	"accent_color",
	"label",
	"url",
]);

/** the visible content of the containers, as a string for comparison */
function contentSignature(containers: APIContainerComponent[]) {
	return JSON.stringify(containers, (key, value: unknown) => {
		// keys are "" for the root and indexes for array items, which are always kept
		const isKept = key === "" || /^\d+$/.test(key) || comparedKeys.has(key);
		if (!isKept || value === null) return undefined;
		// Discord stores custom emojis the bot can't use as `:name:`, so compare emojis by name
		if (typeof value === "string")
			return value.replaceAll(/<a?(:\w+:)\d+>/g, "$1");
		// Discord orders some keys differently, e.g. a section's `accessory` before its `components`
		if (typeof value === "object" && !Array.isArray(value))
			return Object.fromEntries(
				Object.entries(value).toSorted(([a], [b]) => a.localeCompare(b)),
			);
		return value;
	});
}

/** makes the bot's messages in the info channel match `getInfoContainers()`, deleting and reposting all of them when the content differs */
export async function syncInfoMessages() {
	const channel = channels.info;
	const infoContainers = getInfoChannelContent();
	const messages = await channel.messages.fetch();
	const ownMessages = [...messages.values()]
		.filter((message) => message.author.id === message.client.user.id)
		.toSorted((a, b) => a.createdTimestamp - b.createdTimestamp);

	const postedContainers = ownMessages
		.flatMap((message) => message.components)
		.filter((component) => component instanceof ContainerComponent)
		.map((container) => container.toJSON());
	const wantedContainers = infoContainers.map((container) =>
		container.toJSON(),
	);
	if (contentSignature(postedContainers) === contentSignature(wantedContainers))
		return;

	await Promise.all(ownMessages.map((message) => message.delete()));

	// sequential so messages post in section order
	for (const container of infoContainers) {
		await channel.send({
			components: [container],
			flags: MessageFlags.IsComponentsV2,
			allowedMentions: {},
		});
	}
}
