import { ModalBuilder } from "discord.js";

import type { JSX } from "#components/jsx-runtime";

/**
 * a JSX Modal as an argument for `showModal`, e.g. `showModal(modalFromJsx(<Modal …>…</Modal>))`.
 * JSX types every element as `JSX.Element`, so this checks it's a Modal
 */
export function modalFromJsx(element: JSX.Element) {
	if (!(element instanceof ModalBuilder))
		throw new Error("modalFromJsx expects a Modal");
	return element;
}
