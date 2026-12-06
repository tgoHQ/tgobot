import type { User } from "discord.js";

import { Container } from "#components/ui/Container";
import { Section } from "#components/ui/Section";
import { Separator } from "#components/ui/Separator";
import { Text } from "#components/ui/Text";
import { Thumbnail } from "#components/ui/Thumbnail";
import { colors } from "#config/colors";

type ModLogEntryProps = {
	/** what happened, e.g. "Banned @user"; shown as the heading */
	action: string;
	reason?: string | undefined;
	/** the moderator who took the action */
	author: User;
	/** the user acted on, for actions on a user rather than a channel */
	target?: User;
};

/** a mod log entry for a moderation action */
export function ModLogEntry({
	action,
	reason,
	author,
	target,
}: ModLogEntryProps) {
	// `>>>` quotes the rest of the text block, so the reason comes last
	const details = (
		<Text>{`
			### ${action}
			**Reason**
			>>> ${reason ?? "No reason provided."}
		`}</Text>
	);

	return (
		<Container accentColor={colors.staffGreen.decimal}>
			{target ? (
				<Section accessory={<Thumbnail url={target.displayAvatarURL()} />}>
					{details}
				</Section>
			) : (
				details
			)}
			<Separator />
			<Text>{`
				-# Issued by ${author}
				${target ? `-# ${target.displayName} · ${target.username} · ${target.id}` : ""}
			`}</Text>
		</Container>
	);
}
