import { mapUnsplashPhotoToPhoto } from "./adapters";
import type { Photo, UnsplashSearchResponse } from "./types";

type FetchImagesProps = {
    query: string;
    page: number;
    perPage: number;
}

export const fetchSearchImages = async (
    { query, page, perPage }: FetchImagesProps,
): Promise<{ photos: Photo[]; total: number; totalPages: number }> => {

    const UNSPLASH_BASE_URL = "https://api.unsplash.com/search/photos";
    const accessKey = import.meta.env.VITE_UNSPLASH_ACCESS_KEY;

    const queryTerm = encodeURIComponent(query);

    if (!accessKey) {
        throw new Error("VITE_UNSPLASH_ACCESS_KEY is not set");
    }

    const response = await fetch(`${UNSPLASH_BASE_URL}?query=${queryTerm}&page=${page}&per_page=${perPage}`, {
        headers: {
            Authorization: `Client-ID ${accessKey}`,
            "Accept-Version": "v1",
        },
    });
    if (!response.ok) {
        throw new Error(`Failed to fetch images: ${response.statusText}`);
    }
    const data = await response.json() as UnsplashSearchResponse;
    return {
        photos: data.results.map(mapUnsplashPhotoToPhoto),
        total: data.total,
        totalPages: data.total_pages,
    };
};