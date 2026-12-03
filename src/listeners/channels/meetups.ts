import { Events, Listener } from "@sapphire/framework";
import {
	ButtonBuilder,
	ButtonStyle,
	ContainerBuilder,
	MessageFlags,
	ThreadChannel,
} from "discord.js";
import { CHANNEL_MEETUPS } from "#lib/loadDiscordObjects";
import { sleep } from "#util/sleep";
import { removeTabs } from "#util/removeTabs";
import { buildPublicVouchList } from "#lib/vouch/vouchList";
import { colors } from "#util/colors";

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
							Thanks for posting, ${owner}! Please remember:

							- **Always be safe and vet anyone you choose to meet up with!**
							- **Posts that are missing information will be deleted!**
							- Your post should include:
							  - Destination of the trip, or your general location and travel radius
							  - The type of activity
							  - Your experience level
							  - A date or date range
							  - The appropriate tags for region and activity type
						`),
					),
				),
			new ContainerBuilder()
				.setAccentColor(colors.staffGreen.decimal)
				.addTextDisplayComponents((text) =>
					text.setContent(
						removeTabs(`
							### Vouch System
							A vouch is a member's way of saying they met someone in person and had a good experience.

							Before you meet up, check who has vouched for the people you're meeting. After a meetup, add a vouch for anyone you'd happily meet up with again.
						`),
					),
				)
				.addActionRowComponents((row) =>
					row.addComponents(
						new ButtonBuilder()
							.setCustomId("vouch-open-check")
							.setLabel("Check someone's vouches")
							.setStyle(ButtonStyle.Primary),
						new ButtonBuilder()
							.setCustomId("vouch-open-add")
							.setLabel("Add a vouch")
							.setStyle(ButtonStyle.Secondary),
						new ButtonBuilder()
							.setCustomId("vouch-info")
							.setLabel("More about the vouch system")
							.setStyle(ButtonStyle.Secondary),
						new ButtonBuilder()
							.setCustomId("vouch-open-list")
							.setLabel("Remove a vouch")
							.setStyle(ButtonStyle.Danger),
					),
				),
			...(await buildPublicVouchList(owner, { infoButton: false })),
		];

		await thread.send({
			components,
			flags: MessageFlags.IsComponentsV2,
			allowedMentions: { users: [owner.id] },
		});
	}
}
