import { UserError } from "@sapphire/framework";
import humanizeDuration from "humanize-duration";
import parseDuration from "parse-duration";

/** parses a typed duration like `2h` or `3 days` into milliseconds, rejecting anything unreadable or outside `min` to `max` */
export function parseDurationInput({
	input,
	min,
	max,
}: {
	input: string;
	min: number;
	max: number;
}) {
	const duration = parseDuration(input);

	if (duration === null) {
		throw new UserError({
			identifier: "InvalidDuration",
			message: `\`${input}\` isn't a duration I can read. Try something like \`30m\`, \`12h\`, or \`3d\`.`,
		});
	}

	if (duration < min || duration > max) {
		throw new UserError({
			identifier: "DurationOutOfRange",
			message: `The duration must be between ${formatLimit(min)} and ${formatLimit(max)}.`,
		});
	}

	return duration;
}

/** days at most, to match how Discord states its limits (28 days, not 4 weeks) */
function formatLimit(duration: number) {
	return humanizeDuration(duration, { units: ["d", "h", "m", "s"] });
}
