import type { User } from "discord.js";

import { Emoji } from "#config/emoji";
import { handleUserModAction } from "#features/moderation/actions/users/index";

type WarnUserOpts = {
	/** the user who is receiving the warning */
	targetUser: User;
	/** the reason/content of the warning */
	reason: string;
	/** the user who created the warning */
	author: User;
};

/** mod action to warn a user */
export async function warn({ targetUser, reason, author }: WarnUserOpts) {
	const string = `${Emoji.Warn} Warned ${targetUser}`;

	await handleUserModAction({ targetUser, string, reason, author });

	return string;
}
