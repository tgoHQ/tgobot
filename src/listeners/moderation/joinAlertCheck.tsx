import { Listener, Events } from "@sapphire/framework";
import { GuildMember, MessageFlags } from "discord.js";

import { fromJsx } from "#components/fromJsx";
import { Container } from "#components/ui/Container";
import { Section } from "#components/ui/Section";
import { Text } from "#components/ui/Text";
import { Thumbnail } from "#components/ui/Thumbnail";
import { colors } from "#config/colors";
import { channels } from "#lib/discordObjects";
import { getJoinAlertByUser } from "#lib/moderation/joinAlert";

export class JoinAlertCheckListener extends Listener {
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
		const joinAlert = await getJoinAlertByUser(member.id);
		if (!joinAlert) return;

		await channels.alert.send({
			components: fromJsx(
				<Container accentColor={colors.yellow.decimal}>
					<Section
						accessory={<Thumbnail url={member.user.displayAvatarURL()} />}
					>
						<Text>{`
							## Join Alert
							${member.user} has joined the server.
							-# Added by <@${joinAlert.authorId}> on <t:${Math.round(joinAlert.createdAt.getTime() / 1000)}:D>
							${joinAlert.reason ? `\n> ${joinAlert.reason}` : ""}
						`}</Text>
					</Section>
				</Container>,
			),
			flags: MessageFlags.IsComponentsV2,
		});
	}
}
