import { User, inlineCode } from "discord.js";

import { Emoji } from "#config/emoji";
import type { InfractionType } from "#features/moderation/infractions/infractionTypes";

/** unified interface for creating an infraction against a user */
export async function createInfraction({
	type,
	user,
	author,
	comment,
}: {
	type: InfractionType;
	user: User;
	author: User;
	comment: string | null;
}) {
	if (user === author) {
		return {
			infractionString: `${Emoji.False} You can't give yourself an infraction!`,
			actionResultsString: "",
		};
	}

	//combine infraction string and mod comment to create reason
	const reason = `${type.group}: ${type.title}${comment ? ". Comment: " + comment : ""}.`;

	const infractionString = `${Emoji.True} Logged infraction ${inlineCode(
		`${type.group}: ${type.title}`,
	)} against ${user}${comment ? " with comment " + inlineCode(comment) : ""}.`;

	//execute the chosen infraction type module
	const actionResultsString = await type.execute({
		targetUser: user,
		author,
		reason,
	});

	return {
		infractionString,
		actionResultsString,
	};
}
