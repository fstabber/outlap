import type { Picture } from '@sveltejs/enhanced-img';
import type { EventImage } from '#lib/series.ts';

const PHOTOS = import.meta.glob<Picture>('/src/lib/assets/photos/*.{jpg,png}', {
	eager: true,
	query: {
		enhanced: true,
		imgSizes: '(min-width: 980px) 571px, (min-width: 640px) 60vw, 75vw',
		format: 'avif;webp'
	},
	import: 'default'
});

/** The responsive build of an event photo, if its file is bundled. */
export function eventPhoto(photo: EventImage | undefined): Picture | undefined {
	return photo && PHOTOS[`/src/lib/assets${photo.src}`];
}
