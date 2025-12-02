import type { Photo, UnsplashPhotoRaw } from "./types";

export const mapUnsplashPhotoToPhoto = (raw: UnsplashPhotoRaw): Photo => {
	return {
		id: raw.id,
		url: raw.urls.regular,
		title: raw.title ?? raw.alt_description ?? raw.description ?? "Untitled",
		author: raw.user.name,
		authorUsername: raw.user.username,
		authorAvatarUrl: raw.user.profile_image.medium,
		likes: raw.likes,
		description: raw.description ?? raw.alt_description ?? "Untitled",
		createdAt: raw.created_at,
		width: raw.width,
		height: raw.height,
	};
};
