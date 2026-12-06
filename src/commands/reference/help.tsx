import { Command } from "@sapphire/framework";
import { MessageFlags } from "discord.js";

import { fromJsx } from "#components/fromJsx";
import { Container } from "#components/ui/Container";
import { Separator } from "#components/ui/Separator";
import { Text } from "#components/ui/Text";
import { colors } from "#config/colors";
import { Emoji } from "#config/emoji";
import { irlCommandMention } from "#lib/metUsers/metUsersCommand";

export class HelpCommand extends Command {
	public constructor(context: Command.LoaderContext, options: Command.Options) {
		super(context, {
			...options,
		});
	}
	public override registerApplicationCommands(registry: Command.Registry) {
		registry.registerChatInputCommand((builder) => {
			builder.setName("help").setDescription("List commands you can use");
		});
	}

	public override async chatInputRun(
		interaction: Command.ChatInputCommandInteraction,
	) {
		const [irlRecord, irlCheck] = await Promise.all([
			irlCommandMention("record"),
			irlCommandMention("check"),
		]);

		await interaction.reply({
			flags: MessageFlags.IsComponentsV2,
			components: fromJsx(
				<Container accentColor={colors.staffGreen.decimal}>
					<Text># {Emoji.SlashCommand} TGO Command Help</Text>
					<Separator spacing="large" />
					<Text>{`
						### Reference
						</snippet:1205576907517599815>: Pull up commonly used links or the answer to an FAQ.
						</guide:1280285914765201461>: Pull up an article from TGO Guide.

						### Met IRL
						${irlRecord}: Record a server member you've met IRL.
						${irlCheck}: See who someone has met IRL.

						### Roles and Ranks
						<id:customize>: See the available roles and choose yours.
						</rank:1010973721076432957>: Check your current level and rank in the server.
						</leaderboard:1010973726558388304>: See the full leaderboard of server ranks.
						
						### Server
						</vcping:1164780041104793632>: Notify users with the vcping role that the VC channel is in use.
						</bump:947088344167366698>: Bump the server on Disboard.
						</tickets open:839848848003825673>: Open a ticket to talk to the server staff.
						</stats message:1025501230044286982>: See server statistics.
						
						### Climbing
						</climb:1081349272986988555>: Display info about a climbing route from OpenBeta.
						</crag:1081476008538030140>: Display info about a crag from OpenBeta.
						</rockgrade:1408972696976363634>: Display info about a climbing grade and convert to other scales.
					`}</Text>
				</Container>,
			),
		});
	}
}
