import { Listener } from "@sapphire/framework";
import { GuildMember, Events } from "discord.js";

import { roles } from "#util/discordObjects";

export class BotJoinListener extends Listener {
	public constructor(
		context: Listener.LoaderContext,
		options: Listener.Options,
	) {
		super(context, {
			...options,
			event: Events.GuildMemberAdd,
		});
	}

	public async run(member: GuildMember) {
		if (member.user.bot) {
			//add bot role if new member is a bot
			await member.guild.members.addRole({
				user: member.user,
				role: roles.bot,
			});
		}
	}
}
