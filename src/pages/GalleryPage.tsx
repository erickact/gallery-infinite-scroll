import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { GalleryHeader } from "../components/gallery/GalleryHeader";
import { ImageGrid } from "../components/gallery/ImageGrid";
import { ImageModal } from "../components/gallery/ImageModal";
import { fetchRandomImages } from "../lib/unsplash/fetchRandomImages";
import { fetchSearchImages } from "../lib/unsplash/fetchSearchImages";
import type { Photo } from "../lib/unsplash/types";

export function GalleryPage() {
	const [searchQuery, setSearchQuery] = useState("");
	const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);

	const trimmedSearchQuery = searchQuery.trim();
	const hasSearchText = trimmedSearchQuery.length > 0;

	const mode = hasSearchText ? "search" : "random";

	const { data, isLoading, isError } = useQuery({
		queryKey: ["photos", mode, trimmedSearchQuery],
		queryFn: () => {
			if (mode === "search") {
				return fetchSearchImages({
					query: trimmedSearchQuery,
					page: 1,
					perPage: 12,
				});
			}
			return fetchRandomImages();
		},
	});

	const photos = data ? data.photos : [];

	const handlePhotoClick = (photo: Photo) => {
		setSelectedPhoto(photo);
	};

	const handleSearchChange = (value: string) => {
		setSearchQuery(value);
		console.log(value);
	};

	return (
		<div className="w-full">
			<GalleryHeader
				searchQuery={searchQuery}
				onSearchChange={handleSearchChange}
			/>
			{isLoading && <div>Loading...</div>}
			{isError && <div>Error loading photos</div>}
			<ImageGrid photos={photos} onPhotoClick={handlePhotoClick} />
			<ImageModal
				photo={selectedPhoto}
				onClose={() => setSelectedPhoto(null)}
			/>
		</div>
	);
}
