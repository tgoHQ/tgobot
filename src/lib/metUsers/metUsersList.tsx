import { time, TimestampStyles, type User } from "discord.js";

import { fromJsx } from "#components/fromJsx";
import { Button } from "#components/ui/Button";
import { ButtonRow } from "#components/ui/ButtonRow";
import { Container } from "#components/ui/Container";
import { Separator } from "#components/ui/Separator";
import { Text } from "#components/ui/Text";
import { colors } from "#config/colors";
import { getMetUsers, getOtherUserId } from "#lib/metUsers/metUsers";

/** message components listing who a user has met up with */
export async function buildMetUsersList(
	user: User,
	opts: { infoButton: boolean },
) {
	const meetups = await getMetUsers(user.id);

	const entries = meetups.length
		? meetups
				.map(
					(meetup) =>
						`- <@${getOtherUserId(meetup, user.id)}> · ${time(meetup.createdAt, TimestampStyles.ShortDate)}`,
				)
				.join("\n")
		: `Nobody has recorded meeting ${user} yet.`;

	return fromJsx(
		<Container accentColor={colors.staffGreen.decimal}>
			<Text>{`## ${user} has met ${meetups.length} ${meetups.length === 1 ? "person" : "people"} IRL`}</Text>
			<Separator />
			<Text>{entries}</Text>
			{opts.infoButton && [
				<Separator />,
				<ButtonRow>
					<Button customId="met-users-info" label="What is this?" emoji="ℹ️" />
				</ButtonRow>,
			]}
		</Container>,
	);
}
