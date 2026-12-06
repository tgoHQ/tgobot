import { modalFromJsx } from "#components/modalFromJsx";
import { Label } from "#components/ui/Label";
import { Modal } from "#components/ui/Modal";
import { Text } from "#components/ui/Text";
import { UserSelect } from "#components/ui/UserSelect";

export function buildRecordMetUserModal() {
	return modalFromJsx(
		<Modal customId="met-users-record" title="Record someone you met IRL">
			<Text>{`
				Record a server member you've met up with in person. It shows on both of your Met IRL lists, so other members can see who you've each met and ask them how it went.

				The other person gets a ping letting them know. Only mods can remove a record, so make sure you really met.
			`}</Text>
			<Label
				label="Who did you meet up with?"
				description="Only record someone you physically met up with."
			>
				<UserSelect customId="user" required />
			</Label>
		</Modal>,
	);
}

/** modal for picking whose Met IRL list to see, with `defaultUserId` preselected */
export function buildCheckMetUsersModal(defaultUserId: string) {
	return modalFromJsx(
		<Modal customId="met-users-check" title="Check who someone has met IRL">
			<Label label="Whose Met IRL list do you want to see?">
				<UserSelect customId="user" required defaultUsers={[defaultUserId]} />
			</Label>
		</Modal>,
	);
}
