import { useInfiniteQuery } from "@tanstack/react-query";
import { fetchRandomImages } from "../lib/unsplash/fetchRandomImages";
import { fetchSearchImages } from "../lib/unsplash/fetchSearchImages";
import type { Photo } from "../lib/unsplash/types";

type UseImageSearchProps = {
	query: string;
	mode: "search" | "random";
};

type InfinitePage = {
	photos: Photo[];
	totalPages: number;
};

const PHOTOS_PER_PAGE = 12;

export const useImageSearch = ({ query, mode }: UseImageSearchProps) => {
	const trimmedQuery = query.trim();
	const enabled = mode === "random" || trimmedQuery.length > 0;

	const {
		data,
		isLoading,
		isError,
		hasNextPage,
		fetchNextPage,
		isFetchingNextPage,
	} = useInfiniteQuery<InfinitePage>({
		queryKey: ["photos", mode, trimmedQuery],
		initialPageParam: 1,
		enabled,
		retry: 1,
		queryFn: async ({ pageParam }) => {
			const currentPage = typeof pageParam === "number" ? pageParam : 1;

			if (mode === "search") {
				return fetchSearchImages({
					query: trimmedQuery,
					page: currentPage,
					perPage: PHOTOS_PER_PAGE,
				});
			}

			return fetchRandomImages();
		},

		getNextPageParam: (lastPage, allPages) => {
			if (mode === "search") {
				const nextPage = allPages.length + 1;
				return nextPage <= lastPage.totalPages ? nextPage : undefined;
			}

			return allPages.length + 1;
		},
	});

	const photos = data?.pages.flatMap((page) => page.photos) ?? [];

	return {
		photos,
		isLoading,
		isError,
		hasNextPage: mode === "random" ? true : Boolean(hasNextPage),
		fetchNextPage,
		isFetchingNextPage,
	};
};
