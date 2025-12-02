import { useQuery } from "@tanstack/react-query";
import { useQueryState, parseAsString } from "nuqs";
import { GalleryHeader } from "../components/gallery/GalleryHeader";
import { ImageGrid } from "../components/gallery/ImageGrid";
import { ImageModal } from "../components/gallery/ImageModal";
import { fetchRandomImages } from "../lib/unsplash/fetchRandomImages";
import { fetchSearchImages } from "../lib/unsplash/fetchSearchImages";
import type { Photo } from "../lib/unsplash/types";

export function GalleryPage() {
	const [searchQuery, setSearchQuery] = useQueryState(
		"q",
		parseAsString.withDefault(""),
	);
	const [selectedPhotoId, setSelectedPhotoId] = useQueryState(
		"photoId",
		parseAsString,
	);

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
	const selectedPhoto =
		selectedPhotoId != null
			? photos.find((photo) => photo.id === selectedPhotoId) ?? null
			: null;

	const handlePhotoClick = (photo: Photo) => {
		setSelectedPhotoId(photo.id);
	};

	const handleSearchChange = (value: string) => {
		setSearchQuery(value);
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
				onClose={() => setSelectedPhotoId(null)}
			/>
		</div>
	);
}
