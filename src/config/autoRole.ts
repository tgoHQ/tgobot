import type { AutoRoleConfigRule } from "#features/auto-role/logic";
import { roles } from "#util/discordObjects";

export function getAutoRoleConfig(): AutoRoleConfigRule[] {
	return [
		{
			role: roles.perks,
			mode: "sync",
			roleRequirements: {
				roles: [
					roles.moderatorBase,
					roles.expert,
					roles.boosterBase,
					roles.patronBase,
				],
				type: "any",
			},
		},
		{
			role: roles.boosterCosmetic,
			mode: "remove",
			roleRequirements: {
				roles: [roles.boosterBase],
				type: "all",
			},
		},
		{
			role: roles.patronCosmetic,
			mode: "remove",
			roleRequirements: {
				roles: [roles.patronBase],
				type: "all",
			},
		},
		{
			role: roles.moderatorCosmetic,
			mode: "sync",
			roleRequirements: {
				roles: [roles.moderatorBase],
				type: "all",
			},
		},
	];
}
