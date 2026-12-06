import type { User } from "discord.js";

import { Emoji } from "#config/emoji";
import { handleUserModAction } from "#features/moderation/actions/users/index";
import { homeGuild } from "#util/discordObjects";

/** mod action to kick a user */
export async function kick({
	targetUser,
	reason,
	author,
	loggingOnly,
}: {
	targetUser: User;
	reason?: string;
	author: User;
	loggingOnly?: boolean;
}) {
	const string = `${Emoji.Kick} Kicked ${targetUser}`;

	await handleUserModAction({ targetUser, string, reason, author });

	if (!loggingOnly) {
		await homeGuild.members.kick(targetUser);
	}

	return string;
}
