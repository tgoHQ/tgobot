import type { User } from "discord.js";

import { Emoji } from "#config/emoji";
import { handleUserModAction } from "#features/moderation/actions/users/index";
import { homeGuild } from "#util/discordObjects";
import { getDuration } from "#util/getDuration";

/** mod action to ban a user */
export async function ban({
	targetUser,
	reason,
	author,
	loggingOnly,
	deleteMessages,
}: {
	targetUser: User;
	reason?: string;
	author: User;
	loggingOnly?: boolean;
	deleteMessages: boolean;
}) {
	const string = `${Emoji.Ban} Banned ${targetUser}`;

	await handleUserModAction({ targetUser, string, reason, author });

	if (!loggingOnly) {
		await homeGuild.bans.create(targetUser, {
			reason,
			deleteMessageSeconds: deleteMessages ? getDuration.days(7) / 1000 : 0,
		});
	}

	return string;
}
