import type { GuildTextBasedChannel, User } from "discord.js";
import humanizeDuration from "humanize-duration";

import { Emoji } from "#config/emoji";
import { handleToolModAction } from "#features/moderation/actions/tools/index";

/** mod action to set the slowmode in a channel */
export async function slowmode({
	targetChannel,
	reason,
	author,
	interval,
}: {
	targetChannel: GuildTextBasedChannel;
	reason?: string;
	author: User;
	/** Slowmode interval in milliseconds */
	interval: number;
}) {
	await targetChannel.setRateLimitPerUser(interval / 1000, reason);

	const string = `${Emoji.Slowmode} Set slowmode to ${humanizeDuration(
		interval,
	)} in ${targetChannel}`;

	await handleToolModAction({ string, author, reason });

	return string;
}
