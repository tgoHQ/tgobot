import {
	YosemiteDecimal,
	UIAA,
	French,
	Ewbank,
	Saxon,
	Norwegian,
	BrazilianCrux,
	Font,
	VScale,
	AI,
	WI,
	Aid,
} from "@openbeta/sandbag";
import { Command, UserError } from "@sapphire/framework";
import { MessageFlags } from "discord.js";

import { fromJsx } from "#components/fromJsx";
import { Container } from "#components/ui/Container";
import { Separator } from "#components/ui/Separator";
import { Text } from "#components/ui/Text";
import { colors } from "#config/colors";

// todo sandbag doesn't export an array of all the scales - make a PR to fix this
export const gradeScales = [
	YosemiteDecimal,
	UIAA,
	French,
	Ewbank,
	Saxon,
	Norwegian,
	BrazilianCrux,
	Font,
	VScale,
	AI,
	WI,
	Aid,
];

//todo sandbag doesn't export the GradeScale type - make a PR to fix this
type GradeScale = (typeof gradeScales)[number];

export class GradesCommand extends Command {
	public constructor(context: Command.LoaderContext, options: Command.Options) {
		super(context, {
			...options,
		});
	}
	public override registerApplicationCommands(registry: Command.Registry) {
		registry.registerChatInputCommand((builder) => {
			builder
				.setName("rockgrade")
				.setDescription(
					"Displays info about a climbing grade and converts it to other scales.",
				)
				.addStringOption((option) =>
					option
						.setName("scale")
						.setDescription("The scale of the grade you're looking up")
						.setRequired(true)
						.addChoices(
							gradeScales.map((scale) => {
								return {
									name: scale.displayName,
									value: scale.name,
								};
							}),
						),
				)
				.addStringOption((option) =>
					option
						.setName("grade")
						.setDescription("The grade to look up")
						.setAutocomplete(true)
						.setRequired(true),
				);
		});
	}

	public override async chatInputRun(
		interaction: Command.ChatInputCommandInteraction,
	) {
		const input = interaction.options.getString("grade", true);
		const [scaleName, grade] = input.split("@");

		//find grade scale from input
		const scale = gradeScales.find((gradeScale) => {
			return gradeScale.name === scaleName;
		});

		// autocomplete values are `scale@grade`, so anything else was typed in by hand
		if (!scale || !grade) {
			throw new UserError({
				identifier: "GradeNotFromList",
				message: "Pick a grade from the list that appears as you type.",
			});
		}

		const conversions = getAllConversionsForGrade(grade, scale);
		const conversionsFormatted = conversions
			.map(
				(conversion) =>
					`\`${conversion.grade}\` | ${conversion.scale.displayName}`,
			)
			.join("\n\n");

		await interaction.reply({
			flags: MessageFlags.IsComponentsV2,
			components: fromJsx(
				<Container accentColor={colors.staffGreen.decimal}>
					<Text>
						# `{grade}` | {scale.displayName}
					</Text>
					<Separator spacing="large" />
					<Text>**Difficulty:** {scale.getGradeBand(grade)}</Text>
					<Separator spacing="large" />
					<Text>
						{conversionsFormatted.length > 0
							? conversionsFormatted
							: "No conversions available."}
					</Text>
				</Container>,
			),
		});
	}

	public override autocompleteRun(
		interaction: Command.AutocompleteInteraction,
	) {
		const scaleName = interaction.options.getString("scale");
		const gradeQuery = interaction.options.getString("grade") ?? "";

		// if no scale is selected yet, return no items
		if (!scaleName) {
			return interaction.respond([]);
		}

		//get the scale
		const gradeScale = gradeScales.find((scale) => {
			return scale.name === scaleName;
		});
		if (!gradeScale) return interaction.respond([]);

		const filteredGrades = gradeScale.grades.filter((grade) => {
			return grade.toUpperCase().includes(gradeQuery.toUpperCase());
		});

		const options = filteredGrades.map((grade) => {
			return {
				name: grade,
				value: `${gradeScale.name}@${grade}`,
			};
		});

		//the max number of options to return is 25
		const result = options.slice(0, 24);

		return interaction.respond(result);
	}
}

function getAllConversionsForGrade(grade: string, originalScale: GradeScale) {
	const difficultyScore = originalScale.getScore(grade);

	return gradeScales.flatMap((convertScale) => {
		//do not "convert" it to the scale it already is
		if (convertScale.name === originalScale.name) return [];

		//find the grade for this difficulty score within this scale
		return {
			scale: convertScale,
			grade: convertScale.getGrade(difficultyScore),
		};
	});
}
