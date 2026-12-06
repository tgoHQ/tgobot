import { Events, Listener } from "@sapphire/framework";
import { MessageFlags, ThreadChannel } from "discord.js";

import { fromJsx } from "#components/fromJsx";
import { Container } from "#components/ui/Container";
import { Text } from "#components/ui/Text";
import { colors } from "#config/colors";
import { channels } from "#lib/discordObjects";
import { getDuration } from "#util/getDuration";
import { sleep } from "#util/sleep";

export class ReadyListener extends Listener {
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
		if (thread.parent !== channels.photos) return; //if message not from photos channel, return

		await sleep(getDuration.seconds(6)); //bot crashes if it tries before the images are done uploading
		const post = await thread.fetchStarterMessage();

		await post?.react("🫘");

		if (post?.attachments.size === 0) {
			await post.reply({
				components: fromJsx(
					<Container accentColor={colors.destructive.decimal}>
						<Text>{`
							### Your post must contain at least one photo
							This post has been locked and will be deleted in 5 minutes. Please create a new post with your photos attached.
						`}</Text>
					</Container>,
				),
				flags: MessageFlags.IsComponentsV2,
			});
			await thread.setLocked(true);

			//delete the post in 5 minutes
			await sleep(getDuration.minutes(5));
			await thread.delete();
			return;
		}

		await post?.reply({
			components: fromJsx(
				<Container accentColor={colors.tgoGreen.decimal}>
					<Text>{`
						### Thanks for posting!
						Here are a few guidelines to remember.

						**For the poster**
						- If you have more unrelated photos to share later, create a separate post for them.
						- If this post is a writeup of your camping/hiking/backpacking/etc trip, please use ${channels.tripReports} instead.

						**For everyone**
						- This thread is for discussion of the photos shared above, not for general chatting.
						- React to this post with 🫘 to upvote it! Each week, the post with the most beans is crowned "Photo of the Week".
					`}</Text>
				</Container>,
			),
			flags: MessageFlags.IsComponentsV2,
		});
	}
}
