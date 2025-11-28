import { mapUnsplashPhotoToPhoto } from "./adapters";
import type { Photo, UnsplashPhotoRaw } from "./types";

type FetchRandomImagesResult = {
    photos: Photo[];
    total: number;
    totalPages: number;
};

export const fetchRandomImages = async (): Promise<FetchRandomImagesResult> => {

    const UNSPLASH_BASE_URL = "https://api.unsplash.com/photos/random";
    const count = 12;
    const accessKey = import.meta.env.VITE_UNSPLASH_ACCESS_KEY;

    if (!accessKey) {
        throw new Error("VITE_UNSPLASH_ACCESS_KEY is not set");
    }

    const response = await fetch(`${UNSPLASH_BASE_URL}?count=${count}`, {
        headers: {
            Authorization: `Client-ID ${accessKey}`,
            "Accept-Version": "v1",
        },
    });
    if (!response.ok) {
        throw new Error(`Failed to fetch images: ${response.statusText}`);
    }
    const data = await response.json() as UnsplashPhotoRaw[];

    const photos = data.map(mapUnsplashPhotoToPhoto);
    const total = photos.length;
    const totalPages = 1;

    return {
        photos,
        total,
        totalPages,
    };
};