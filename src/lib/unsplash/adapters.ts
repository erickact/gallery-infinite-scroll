import type { Photo, UnsplashPhotoRaw } from "./types";

export const mapUnsplashPhotoToPhoto = (raw: UnsplashPhotoRaw): Photo => {
    return {
        id: raw.id,
        url: raw.urls.regular,
        title: raw.alt_description ?? raw.description ?? "Untitled",
        author: raw.user.name,
        likes: raw.likes,
    };
};