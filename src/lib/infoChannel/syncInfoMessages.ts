import {
	type APIContainerComponent,
	ComponentType,
	ContainerComponent,
	MessageFlags,
} from "discord.js";

import { getInfoChannelContent } from "#lib/infoChannel/content";
import { CHANNEL_INFO } from "#lib/loadDiscordObjects";

/** the text and accent colors of the containers, as a string for comparison */
function contentSignature(containers: APIContainerComponent[]) {
	return JSON.stringify(
		containers.map((container) => ({
			accentColor: container.accent_color ?? null,
			texts: container.components.flatMap((component) =>
				component.type === ComponentType.TextDisplay ? [component.content] : [],
			),
		})),
	);
}

/** makes the bot's messages in the info channel match `getInfoContainers()`, deleting and reposting all of them when the content differs */
export async function syncInfoMessages() {
	const channel = await CHANNEL_INFO();
	const infoContainers = await getInfoChannelContent();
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
