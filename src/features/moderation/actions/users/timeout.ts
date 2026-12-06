import { UserError } from "@sapphire/framework";
import { RESTJSONErrorCodes, User } from "discord.js";
import humanizeDuration from "humanize-duration";

import { Emoji } from "#config/emoji";
import { handleUserModAction } from "#features/moderation/actions/users/index";
import { homeGuild } from "#util/discordObjects";
import { isDiscordApiError } from "#util/isDiscordApiError";

/** mod action to timeout a user */
export async function timeout({
	targetUser,
	reason,
	author,
	duration,
	loggingOnly,
}: {
	targetUser: User;
	reason: string;
	author: User;
	/** Timeout duration in milliseconds */
	duration: number;
	loggingOnly?: boolean;
}) {
	const string = `${
		Emoji.Timeout
	} Timed out ${targetUser} for ${humanizeDuration(duration)}`;

	// time out before logging so a failed timeout isn't logged
	if (!loggingOnly) {
		const member = await homeGuild.members
			.fetch(targetUser)
			.catch((error: unknown) => {
				if (isDiscordApiError(error, RESTJSONErrorCodes.UnknownMember)) {
					throw new UserError({
						identifier: "TimeoutTargetNotMember",
						message: `${targetUser} isn't in the server, so they can't be timed out.`,
					});
				}
				throw error;
			});
		await member.timeout(duration, reason);
	}

	await handleUserModAction({ targetUser, string, reason, author });

	return string;
}
