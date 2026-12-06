import { ThumbnailBuilder } from "discord.js";

type ThumbnailProps = {
	/** an http(s) URL or `attachment://<filename>` */
	url: string;
	/** alt text, up to 1024 characters */
	description?: string;
	/** blurs the image until clicked */
	spoiler?: boolean;
};

/** a small image, used as a Section's accessory */
export function Thumbnail({ url, description, spoiler }: ThumbnailProps) {
	return new ThumbnailBuilder({ media: { url }, description, spoiler });
}
