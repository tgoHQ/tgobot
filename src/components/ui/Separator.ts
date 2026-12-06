import { SeparatorBuilder, SeparatorSpacingSize } from "discord.js";

type SeparatorProps = {
	/** padding around the separator; defaults to small */
	spacing?: "small" | "large";
	/** whether to draw a line; defaults to true */
	divider?: boolean;
};

/** vertical space between components, with a dividing line by default */
export function Separator({
	spacing = "small",
	divider = true,
}: SeparatorProps = {}) {
	return new SeparatorBuilder()
		.setSpacing(
			spacing === "large"
				? SeparatorSpacingSize.Large
				: SeparatorSpacingSize.Small,
		)
		.setDivider(divider);
}
