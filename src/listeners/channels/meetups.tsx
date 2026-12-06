import { Events, Listener } from "@sapphire/framework";
import { MessageFlags, ThreadChannel } from "discord.js";

import { fromJsx } from "#components/fromJsx";
import { Button } from "#components/ui/Button";
import { ButtonRow } from "#components/ui/ButtonRow";
import { Container } from "#components/ui/Container";
import { Text } from "#components/ui/Text";
import { colors } from "#config/colors";
import { channels } from "#lib/discordObjects";
import { buildMetUsersList } from "#lib/metUsers/metUsersList";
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
		if (thread.parent !== channels.meetups) return; //if message not from meetups channel, return

		const owner = await thread.client.users.fetch(thread.ownerId);

		await sleep(6000);

		const components = fromJsx(
			<Container accentColor={colors.staffGreen.decimal}>
				<Text>{`
					### Thanks for posting, ${owner}!
					Posts missing any of these will be deleted:
					- **Where:** your destination, or your general location and how far you'll travel
					- **What:** the activity
					- **When:** a date or date range
					- **Experience:** your experience level
					- **Tags:** region and activity type

					**Stay safe:** always vet anyone before you meet up with them.
				`}</Text>
			</Container>,
			<Container accentColor={colors.staffGreen.decimal}>
				<Text>{`
					### About TGO's "Met IRL" system
					Members on TGO can record who they've met in person. Before you choose to meet up with someone, you can check who they've met previously and DM those people to ask how it went. After your meetup, you can log it and the meetup will appear on both of your lists. It's both a safety/vetting feature, and a way to showcase the list of people from TGO that you've met up with IRL.
				`}</Text>
				<ButtonRow>
					<Button
						customId="met-users-open-check"
						style="primary"
						label="Check who someone has met"
						emoji="🔍"
					/>
					<Button
						customId="met-users-open-record"
						label="Record someone you met"
						emoji="🤝"
					/>
					<Button
						customId="met-users-info"
						label="More about Met IRL"
						emoji="ℹ️"
					/>
				</ButtonRow>
			</Container>,
			await buildMetUsersList(owner, { infoButton: false }),
		);

		await thread.send({
			components,
			flags: MessageFlags.IsComponentsV2,
			allowedMentions: { users: [owner.id] },
		});
	}
}
