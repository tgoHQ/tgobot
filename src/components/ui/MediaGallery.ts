import { MediaGalleryBuilder } from "discord.js";

type MediaGalleryItem = {
	/** an http(s) URL or `attachment://<filename>` */
	url: string;
	/** alt text, up to 1024 characters */
	description?: string;
	/** blurs the item until clicked */
	spoiler?: boolean;
};

/** a grid of 1 to 10 images or videos */
export function MediaGallery({ items }: { items: MediaGalleryItem[] }) {
	return new MediaGalleryBuilder({
		items: items.map(({ url, description, spoiler }) => ({
			media: { url },
			description,
			spoiler,
		})),
	});
}
