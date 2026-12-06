import {
	type ChatInputCommandErrorPayload,
	type ContextMenuCommandErrorPayload,
	Events,
	type InteractionHandlerError,
	Listener,
} from "@sapphire/framework";

import { replyWithError } from "#lib/errors/replyWithError";

// Sapphire's default error listeners log these errors; these only respond to the user

export class ChatInputCommandErrorListener extends Listener {
	public constructor(
		context: Listener.LoaderContext,
		options: Listener.Options,
	) {
		super(context, {
			...options,
			name: "chatInputCommandErrorReply",
			event: Events.ChatInputCommandError,
		});
	}

	public async run(error: unknown, payload: ChatInputCommandErrorPayload) {
		await replyWithError(payload.interaction, error);
	}
}

export class ContextMenuCommandErrorListener extends Listener {
	public constructor(
		context: Listener.LoaderContext,
		options: Listener.Options,
	) {
		super(context, {
			...options,
			name: "contextMenuCommandErrorReply",
			event: Events.ContextMenuCommandError,
		});
	}

	public async run(error: unknown, payload: ContextMenuCommandErrorPayload) {
		await replyWithError(payload.interaction, error);
	}
}

export class InteractionHandlerErrorListener extends Listener {
	public constructor(
		context: Listener.LoaderContext,
		options: Listener.Options,
	) {
		super(context, {
			...options,
			name: "interactionHandlerErrorReply",
			event: Events.InteractionHandlerError,
		});
	}

	public async run(error: unknown, payload: InteractionHandlerError) {
		await replyWithError(payload.interaction, error);
	}
}
