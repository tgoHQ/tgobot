import { DiscordAPIError, type RESTJSONErrorCodes } from "discord.js";

/** whether an error is a Discord API error with the given code */
export function isDiscordApiError(error: unknown, code: RESTJSONErrorCodes) {
	return error instanceof DiscordAPIError && error.code === code;
}
