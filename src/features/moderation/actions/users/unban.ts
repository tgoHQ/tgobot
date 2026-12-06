import { type User, DiscordAPIError, RESTJSONErrorCodes } from "discord.js";

import { Emoji } from "#config/emoji";
import { handleUserModAction } from "#features/moderation/actions/users/index";
import { homeGuild } from "#util/discordObjects";

/** mod action to unban a user */
export async function unban({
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
	const string = `${Emoji.True} Unbanned ${targetUser}`;

	// unban before logging so a failed unban isn't logged
	if (!loggingOnly) {
		try {
			await homeGuild.bans.remove(targetUser, reason);
		} catch (error) {
			if (
				error instanceof DiscordAPIError &&
				error.code === RESTJSONErrorCodes.UnknownBan
			) {
				return `${Emoji.False} ${targetUser} isn't banned.`;
			}
			throw error;
		}
	}

	await handleUserModAction({ targetUser, string, reason, author });

	return string;
}
