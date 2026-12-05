import { Command } from "@sapphire/framework";
import { AutocompleteInteraction, MessageFlags } from "discord.js";
import { z } from "zod";

import { env } from "#env";

const searchResultsSchema = z.array(
	z.object({
		url: z.string(),
		raw_url: z.string(),
		meta: z.object({ title: z.string() }),
	}),
);

export class GuideCommand extends Command {
	public constructor(context: Command.LoaderContext, options: Command.Options) {
		super(context, {
			...options,
		});
	}
	public override registerApplicationCommands(registry: Command.Registry) {
		registry.registerChatInputCommand((builder) => {
			builder
				.setName("guide")
				.setDescription("Find an article from the guide.")
				.addStringOption((option) =>
					option
						.setName("query")
						.setDescription("Your search query")
						.setAutocomplete(true)
						.setRequired(true),
				)
				.addUserOption((option) =>
					option
						.setName("user")
						.setDescription("Ping this user in the bot's response")
						.setRequired(false),
				)
				.addBooleanOption((option) =>
					option
						.setName("hidden")
						.setDescription("Make the bot's response visible only to you")
						.setRequired(false),
				);
		});
	}

	public override async chatInputRun(
		interaction: Command.ChatInputCommandInteraction,
	) {
		const taggedUser = interaction.options.getUser("user", false);
		await interaction.reply({
			content: `${interaction.options.getString("query", true)}\n${
				taggedUser ?? ""
			}`,
			flags: interaction.options.getBoolean("hidden")
				? MessageFlags.Ephemeral
				: undefined,
		});
	}

	public override async autocompleteRun(interaction: AutocompleteInteraction) {
		const query = interaction.options.getString("query");
		if (!query) return interaction.respond([]);

		const response = await fetch(
			env.GUIDE_SEARCH_URL + "?q=" + encodeURIComponent(query),
		);
		const results = searchResultsSchema.parse(await response.json());

		// Map the search results to the structure required for Autocomplete
		return interaction.respond(
			results.map((match) => ({
				name: `🔗 ${match.meta.title} (${match.raw_url
					.slice(1, -1)
					.replaceAll("/", " > ")})`,
				value: match.url,
			})),
		);
	}
}
