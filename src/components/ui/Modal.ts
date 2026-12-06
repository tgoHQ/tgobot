import { LabelBuilder, ModalBuilder, TextDisplayBuilder } from "discord.js";

import { type Children, childrenOf, type JSX } from "#components/jsx-runtime";

type ModalChild = LabelBuilder | TextDisplayBuilder;

function isModalChild(child: JSX.Element): child is JSX.Element & ModalChild {
	return child instanceof LabelBuilder || child instanceof TextDisplayBuilder;
}

type ModalProps = {
	/** 1 to 100 characters; identifies the modal when it's submitted */
	customId: string;
	/** up to 45 characters */
	title: string;
	/** 1 to 5 Text and Label components */
	children: Children;
};

/** a popup form; pass it to `showModal` through `modalFromJsx` */
export function Modal({ customId, title, children }: ModalProps) {
	return childrenOf<ModalChild>("Modal", children, isModalChild).reduce(
		(modal, child) =>
			child instanceof LabelBuilder
				? modal.addLabelComponents(child)
				: modal.addTextDisplayComponents(child),
		new ModalBuilder({ custom_id: customId, title }),
	);
}
