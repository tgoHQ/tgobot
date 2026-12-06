/** the decimal number Discord takes for accent colors, from a `#rrggbb` hex code */
function color(hex: `#${string}`) {
	if (!/^#[\da-f]{6}$/i.test(hex))
		throw new Error(`${hex} isn't a #rrggbb hex color`);

	return Number.parseInt(hex.slice(1), 16);
}

export const colors = {
	destructive: color("#ff3131"),
	alert: color("#ffff2e"),
	informational: color("#4a78fc"),

	tgoGreen: color("#137c5a"),
	booster: color("#ff8950"),
};
