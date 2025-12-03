import { parseAsString, useQueryState } from "nuqs";
import { useEffect, useState } from "react";
import { BackToTopButton } from "../components/gallery/BackToTopButton";
import { GalleryHeader } from "../components/gallery/GalleryHeader";
import { ImageGrid } from "../components/gallery/ImageGrid";
import { ImageModal } from "../components/gallery/ImageModal";
import { InfiniteScrollSentinel } from "../components/gallery/InfiniteScrollSentinel";
import { useDebounce } from "../hooks/useDebounce";
import { useImageSearch } from "../hooks/useImageSearch";
import { useInfiniteScroll } from "../hooks/useInfiniteScroll";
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
	const [inputValue, setInputValue] = useState(searchQuery);
	const debouncedSearch = useDebounce(inputValue, 400);

	useEffect(() => {
		setSearchQuery(debouncedSearch);
	}, [debouncedSearch, setSearchQuery]);

	const trimmedSearchQuery = debouncedSearch.trim();
	const hasSearchText = trimmedSearchQuery.length > 0;
	const mode = hasSearchText ? "search" : "random";

	const {
		photos,
		isLoading,
		isError,
		hasNextPage,
		fetchNextPage,
		isFetchingNextPage,
	} = useImageSearch({ query: trimmedSearchQuery, mode });

	const isInitialLoading = isLoading && photos.length === 0;
	const isEmptySearchResult =
		!isLoading && !isError && photos.length === 0 && hasSearchText;

	const selectedPhoto: Photo | null =
		selectedPhotoId != null
			? (photos.find((photo) => photo.id === selectedPhotoId) ?? null)
			: null;

	const { sentinelRef } = useInfiniteScroll({
		enabled: true,
		hasMore: !!hasNextPage,
		isLoading: isFetchingNextPage || isLoading,
		onLoadMore: () => fetchNextPage(),
	});

	const handlePhotoClick = (photo: Photo) => {
		setSelectedPhotoId(photo.id);
	};

	return (
		<div className="w-full">
			<GalleryHeader searchQuery={inputValue} onSearchChange={setInputValue} />
			{isInitialLoading && (
				<div className="py-4 text-sm text-muted-foreground text-center">
					Loading photos…
				</div>
			)}

			{isError && (
				<div className="py-4 text-sm text-red-500 text-center">
					Error loading photos. Please try again.
				</div>
			)}

			{isEmptySearchResult && (
				<div className="py-8 text-sm text-muted-foreground text-center">
					No photos found for{" "}
					<span className="font-semibold">“{trimmedSearchQuery}”</span>.
				</div>
			)}

			<ImageGrid photos={photos} onPhotoClick={handlePhotoClick} />
			<InfiniteScrollSentinel
				sentinelRef={sentinelRef}
				isFetchingNextPage={isFetchingNextPage}
				hasNextPage={hasNextPage}
				hasItems={photos.length > 0}
				isInitialLoading={isInitialLoading}
			/>
			<ImageModal
				photo={selectedPhoto}
				onClose={() => setSelectedPhotoId(null)}
			/>
			<BackToTopButton />
		</div>
	);
}
