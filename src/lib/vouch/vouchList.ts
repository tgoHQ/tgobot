import {
	ButtonBuilder,
	ButtonStyle,
	ContainerBuilder,
	time,
	TimestampStyles,
	type User,
} from "discord.js";
import { getPublicVouchesForUser, getVouchesByAuthor } from "#lib/vouch/vouch";
import { colors } from "#util/colors";

/** message components listing the vouches a user has created, each with a remove button */
export async function buildVouchList(authorId: string) {
	const vouches = await getVouchesByAuthor(authorId);

	const header = new ContainerBuilder()
		.setAccentColor(colors.staffGreen.decimal)
		.addTextDisplayComponents((text) =>
			text.setContent(
				`## Vouches you've given\n-# You've vouched for ${vouches.length} ${vouches.length === 1 ? "person" : "people"}`,
			),
		);

	if (!vouches.length) {
		return [
			header
				.addSeparatorComponents((separator) => separator)
				.addTextDisplayComponents((text) =>
					text.setContent("You haven't vouched for anyone yet."),
				),
		];
	}

	return [
		vouches.reduce(
			(container, vouch) =>
				container
					.addSeparatorComponents((separator) => separator)
					.addSectionComponents((section) =>
						section
							.addTextDisplayComponents((text) =>
								text.setContent(
									`<@${vouch.userId}> · ${time(vouch.createdAt, TimestampStyles.ShortDate)}${vouch.comment ? `\n>>> ${vouch.comment}` : ""}`,
								),
							)
							.setButtonAccessory((button) =>
								button
									.setCustomId(`vouch-remove:${vouch.id}`)
									.setLabel("Remove")
									.setStyle(ButtonStyle.Danger),
							),
					),
			header,
		),
	];
}

/** message components listing the public vouches for a user */
export async function buildPublicVouchList(
	user: User,
	opts: { infoButton: boolean },
) {
	const vouches = await getPublicVouchesForUser(user.id);

	const entries = vouches.length
		? vouches.map(
				(vouch) =>
					`<@${vouch.authorId}> · ${time(vouch.createdAt, TimestampStyles.ShortDate)}${vouch.comment ? `\n>>> ${vouch.comment}` : ""}`,
			)
		: [`${user} has no vouches yet.`];

	const container = entries.reduce(
		(built, entry) =>
			built
				.addSeparatorComponents((separator) => separator)
				.addTextDisplayComponents((text) => text.setContent(entry)),
		new ContainerBuilder()
			.setAccentColor(colors.staffGreen.decimal)
			.addTextDisplayComponents((text) =>
				text.setContent(`## Vouches for ${user}\n-# ${vouches.length} total`),
			),
	);

	if (!opts.infoButton) return [container];

	return [
		container
			.addSeparatorComponents((separator) => separator)
			.addActionRowComponents((row) =>
				row.addComponents(
					new ButtonBuilder()
						.setCustomId("vouch-info")
						.setLabel("What is this?")
						.setStyle(ButtonStyle.Secondary),
				),
			),
	];
}
