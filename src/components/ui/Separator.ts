import { SeparatorBuilder, SeparatorSpacingSize } from "discord.js";

const spacingSizes = {
	small: SeparatorSpacingSize.Small,
	large: SeparatorSpacingSize.Large,
};

type SeparatorProps = {
	/** padding around the separator; Discord defaults to small */
	spacing?: keyof typeof spacingSizes;
	/** whether to draw a line; Discord defaults to true */
	divider?: boolean;
};

/** vertical space between components, with a dividing line by default */
export function Separator({ spacing, divider }: SeparatorProps = {}) {
	return new SeparatorBuilder({
		spacing: spacing && spacingSizes[spacing],
		divider,
	});
}
