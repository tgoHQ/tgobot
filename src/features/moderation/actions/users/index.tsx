import {
	type User,
	CannotSendMessagesToThisUserErrorCodes,
	MessageFlags,
} from "discord.js";

import { fromJsx } from "#components/fromJsx";
import { ModLogEntry } from "#components/ModLogEntry";
import { ButtonLink } from "#components/ui/Button";
import { ButtonRow } from "#components/ui/ButtonRow";
import { Container } from "#components/ui/Container";
import { Separator } from "#components/ui/Separator";
import { Text } from "#components/ui/Text";
import { colors } from "#config/colors";
import { MODERATION_POLICY_URL } from "#config/links";
import { UserNote } from "#features/moderation/userNotes";
import { channels } from "#util/discordObjects";
import { isDiscordApiError } from "#util/isDiscordApiError";

type HandleUserModActionOpts = {
	/** the user who is being actioned */
	targetUser: User;
	/** the user who created the warning */
	author: User;
	/** the string of what the action is */
	string: string;
	/** the reason/content of the action */
	reason?: string;
};

/** to be run in every user mod action module. handles the common logic of DMs and logging */
export async function handleUserModAction(opts: HandleUserModActionOpts) {
	await dmTargetUser(opts);
	await logToUserNotes(opts);
	await postToModlog(opts);
}

async function dmTargetUser({
	targetUser,
	string,
	author,
	reason,
}: HandleUserModActionOpts) {
	try {
		await targetUser.send({
			components: fromJsx(
				<Container accentColor={colors.tgoGreen}>
					<Text>{`
						## Moderation action
						You received a moderation action on **The Great Outdoors**.
					`}</Text>
					<Separator />
					<Text>{`
						**Action**
						${string}

						**Reason**
						>>> ${reason ?? "No reason provided."}
					`}</Text>
					<Text>-# Issued by {author.toString()}</Text>
					<Separator />
					<ButtonRow>
						<ButtonLink
							label="Moderation policies"
							url={MODERATION_POLICY_URL}
						/>
						<ButtonLink
							label="Submit an appeal"
							url="https://forms.gle/4jWKXXXjWPhp9GbW6"
						/>
					</ButtonRow>
				</Container>,
			),
			flags: MessageFlags.IsComponentsV2,
		});
	} catch (error) {
		// the user has DMs closed or isn't in the server
		if (
			!CannotSendMessagesToThisUserErrorCodes.some((code) =>
				isDiscordApiError(error, code),
			)
		)
			throw error;
	}
}

async function logToUserNotes({
	targetUser,
	string,
	reason,
	author,
}: HandleUserModActionOpts) {
	await UserNote.create({
		author,
		content: `${string}. ${reason ?? "No reason provided."}`,
		targetUser,
	});
}

async function postToModlog({
	targetUser,
	string,
	author,
	reason,
}: {
	targetUser: User;
	string: string;
	author: User;
	reason?: string;
}) {
	await channels.modlog.send({
		components: fromJsx(
			<ModLogEntry
				action={string}
				reason={reason}
				author={author}
				target={targetUser}
			/>,
		),
		flags: MessageFlags.IsComponentsV2,
		allowedMentions: {},
	});
}
