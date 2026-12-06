// JSX runtime for the components in this folder; TypeScript compiles `<Text>…</Text>` to `jsx(Text, props)`.
// Components are plain functions that return discord.js builders, so rendering is just calling them.
import type {
	ActionRowBuilder,
	ButtonBuilder,
	ContainerBuilder,
	FileBuilder,
	LabelBuilder,
	MediaGalleryBuilder,
	ModalBuilder,
	RadioGroupBuilder,
	SectionBuilder,
	SeparatorBuilder,
	StringSelectMenuBuilder,
	TextDisplayBuilder,
	TextInputBuilder,
	ThumbnailBuilder,
	UserSelectMenuBuilder,
} from "discord.js";

export declare namespace JSX {
	// every JSX expression has this type, whichever component made it
	type Element =
		| ActionRowBuilder<ButtonBuilder>
		| ButtonBuilder
		| ContainerBuilder
		| FileBuilder
		| LabelBuilder
		| MediaGalleryBuilder
		| ModalBuilder
		| RadioGroupBuilder
		| SectionBuilder
		| SeparatorBuilder
		| StringSelectMenuBuilder
		| TextDisplayBuilder
		| TextInputBuilder
		| ThumbnailBuilder
		| UserSelectMenuBuilder;
	interface ElementChildrenAttribute {
		children: unknown;
	}
}

/** what a component can receive as `children`: one child, several, nested arrays, or nothing */
export type Children = JSX.Element | null | undefined | false | Children[];

/** flattens `children` into a list, dropping the `null`, `undefined`, and `false` left by conditionals */
function childList(children: Children): JSX.Element[] {
	if (Array.isArray(children)) return children.flatMap(childList);
	return children ? [children] : [];
}

/**
 * a component's children as a list, throwing if one isn't allowed there.
 * JSX gives every child the same type, so components check the kind at runtime
 */
export function childrenOf<Child>(
	parent: string,
	children: Children,
	isAllowed: (child: JSX.Element) => child is JSX.Element & Child,
) {
	return childList(children).map((child) => {
		if (!isAllowed(child))
			throw new Error(`${parent} can't contain a ${child.constructor.name}`);
		return child;
	});
}

export function jsx<Props>(
	component: (props: Props) => JSX.Element,
	props: Props,
) {
	return component(props);
}

export { jsx as jsxs };
