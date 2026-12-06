import { MessageFlags, type User } from "discord.js";

import { fromJsx } from "#components/fromJsx";
import { ModLogEntry } from "#components/ModLogEntry";
import { channels } from "#util/discordObjects";

export async function handleToolModAction({
	string,
	author,
	reason,
}: {
	string: string;
	author: User;
	reason?: string;
}) {
	await channels.modlog.send({
		components: fromJsx(
			<ModLogEntry action={string} reason={reason} author={author} />,
		),
		flags: MessageFlags.IsComponentsV2,
		allowedMentions: {},
	});
}
