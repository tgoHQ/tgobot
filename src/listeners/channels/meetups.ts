import { Events, Listener } from "@sapphire/framework";
import {
	ButtonBuilder,
	ButtonStyle,
	ContainerBuilder,
	MessageFlags,
	ThreadChannel,
} from "discord.js";

import { colors } from "#config/colors";
import { CHANNEL_MEETUPS } from "#lib/loadDiscordObjects";
import { buildMetUsersList } from "#lib/metUsers/metUsersList";
import { removeTabs } from "#util/removeTabs";
import { sleep } from "#util/sleep";

export class MeetupsAutoMessageListener extends Listener {
	public constructor(
		context: Listener.LoaderContext,
		options: Listener.Options,
	) {
		super(context, {
			...options,
			event: Events.ThreadCreate,
		});
	}

	public async run(thread: ThreadChannel) {
		if (thread.parent !== (await CHANNEL_MEETUPS())) return; //if message not from meetups channel, return

		const owner = await thread.client.users.fetch(thread.ownerId);

		await sleep(6000);

		const components = [
			new ContainerBuilder()
				.setAccentColor(colors.staffGreen.decimal)
				.addTextDisplayComponents((text) =>
					text.setContent(
						removeTabs(`
							### Thanks for posting, ${owner}!
							Posts missing any of these will be deleted:
							- **Where:** your destination, or your general location and how far you'll travel
							- **What:** the activity
							- **When:** a date or date range
							- **Experience:** your experience level
							- **Tags:** region and activity type

							**Stay safe:** always vet anyone before you meet up with them.
						`),
					),
				),
			new ContainerBuilder()
				.setAccentColor(colors.staffGreen.decimal)
				.addTextDisplayComponents((text) =>
					text.setContent(
						removeTabs(`
							### About TGO's "Met IRL" system
							Members on TGO can record who they've met in person. Before you choose to meet up with someone, you can check who they've met previously and DM those people to ask how it went. After your meetup, you can log it and the meetup will appear on both of your lists. It's both a safety/vetting feature, and a way to showcase the list of people from TGO that you've met up with IRL.
						`),
					),
				)
				.addActionRowComponents((row) =>
					row.addComponents(
						new ButtonBuilder()
							.setCustomId("met-users-open-check")
							.setLabel("Check who someone has met")
							.setEmoji("🔍")
							.setStyle(ButtonStyle.Primary),
						new ButtonBuilder()
							.setCustomId("met-users-open-record")
							.setLabel("Record someone you met")
							.setEmoji("🤝")
							.setStyle(ButtonStyle.Secondary),
						new ButtonBuilder()
							.setCustomId("met-users-info")
							.setLabel("More about Met IRL")
							.setEmoji("ℹ️")
							.setStyle(ButtonStyle.Secondary),
					),
				),
			...(await buildMetUsersList(owner, { infoButton: false })),
		];

		await thread.send({
			components,
			flags: MessageFlags.IsComponentsV2,
			allowedMentions: { users: [owner.id] },
		});
	}
}
