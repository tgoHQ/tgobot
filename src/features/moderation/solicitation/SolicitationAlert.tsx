import type { Message } from "discord.js";

import { Button, ButtonLink } from "#components/ui/Button";
import { ButtonRow } from "#components/ui/ButtonRow";
import { Container } from "#components/ui/Container";
import { Section } from "#components/ui/Section";
import { Separator } from "#components/ui/Separator";
import { Text } from "#components/ui/Text";
import { Thumbnail } from "#components/ui/Thumbnail";
import { colors } from "#config/colors";
import type { SolicitationCheck } from "#features/moderation/solicitation/checkSolicitation";

const summaries = {
	ban: {
		title: "Spam or Scam",
		action: "Banning the user and deleting their messages.",
		color: colors.destructive,
	},
	warn: {
		title: "Soliciting",
		action: "Warning the user and deleting the message.",
		color: colors.alert,
	},
	suspicious: {
		title: "Possible Soliciting",
		action: "No action taken.",
		color: colors.informational,
	},
};

export type SolicitationAlertProps = {
	message: Message;
	check: SolicitationCheck & { verdict: keyof typeof summaries };
};

/** tells mods about a message that looks like spam, a scam, or self-promotion */
export function SolicitationAlert({ message, check }: SolicitationAlertProps) {
	const { title, action, color } = summaries[check.verdict];

	return (
		<Container accentColor={color}>
			<Section
				accessory={<Thumbnail url={message.author.displayAvatarURL()} />}
			>
				<Text>{`
					## ${title}
					By ${message.author} in ${message.channel}
					${action}
				`}</Text>
				<Text>{`-# Bad faith ${formatPercent(check.badFaith)} · Self-promotion ${formatPercent(check.selfPromotion)}`}</Text>
			</Section>
			<Separator />
			{/* text displays cap at 4000 characters total, so leave room for the surrounding text */}
			<Text>{`
				### Message
				${message.content.slice(0, 3500)}
			`}</Text>
			<ButtonRow>
				<ButtonLink label="Jump to message" url={message.url} />
				<Button
					label="Inspect user"
					customId={`inspect-user:${message.author.id}`}
				/>
			</ButtonRow>
		</Container>
	);
}

function formatPercent(probability: number) {
	return `${Math.round(probability * 100)}%`;
}
