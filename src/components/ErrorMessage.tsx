import { Container } from "#components/ui/Container";
import { Text } from "#components/ui/Text";
import { colors } from "#config/colors";
import { Emoji } from "#config/emoji";

/** a message telling the user why their interaction failed */
export function ErrorMessage({ message }: { message: string }) {
	return (
		<Container accentColor={colors.destructive.decimal}>
			<Text>{`${Emoji.False} ${message}`}</Text>
		</Container>
	);
}
