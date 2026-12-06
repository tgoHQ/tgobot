import { MessageFlags, time, TimestampStyles } from "discord.js";

import { fromJsx } from "#components/fromJsx";
import { Container } from "#components/ui/Container";
import { Text } from "#components/ui/Text";
import { colors } from "#config/colors";
import { channels } from "#lib/discordObjects";
import type { MetUser } from "#lib/metUsers/metUsers";

/** pings the member who was recorded as met, in the bots channel */
export async function sendMetUserPing(metUser: MetUser) {
	await channels.bots.send({
		content: `Hi, <@${metUser.metUserId}>! <@${metUser.recorderId}> recorded that you two met IRL! It now shows on both of your Met IRL lists.\n-# Never met them? Let the mods know.`,
		allowedMentions: { users: [metUser.metUserId] },
	});
}

/** posts a new meetup to mod chat */
export async function sendMetUserModMessage(metUser: MetUser) {
	await channels.modChat.send({
		components: fromJsx(
			<Container accentColor={colors.staffGreen.decimal}>
				<Text>{`
					## New Met IRL record
					<@${metUser.recorderId}> recorded meeting <@${metUser.metUserId}> IRL
					-# ID \`${metUser.id}\` · ${time(metUser.createdAt, TimestampStyles.LongDateShortTime)}
				`}</Text>
			</Container>,
		),
		flags: MessageFlags.IsComponentsV2,
		allowedMentions: {},
	});
}
